"use client";

import { useState, useRef } from "react";
import { useUsage } from "@/hooks/useUsage";
import { getProcessor, type ToolSlug } from "@/lib/pdfEngine";
import Link from "next/link";
import { ToolPageLayout } from "@/components/tools/ToolPageLayout";
import { Dropzone } from "@/components/tools/Dropzone";
import { Loader2, CheckCircle2, FileDown, AlertTriangle, Crown, RotateCcw } from "lucide-react";
import { saveAs } from "file-saver";

type ToolStatus = "upload" | "processing" | "complete" | "error";

interface ToolPageClientProps {
  toolName: string;
  toolSlug: ToolSlug;
  toolDescription: string;
  processingMessage: string;
  successMessage: string;
  downloadLabel: string;
  outputFileName?: string;
  outputMimeType?: string;
  accept?: string;
  maxFiles?: number;
}

export function ToolPageClient({
  toolName,
  toolSlug,
  toolDescription,
  processingMessage,
  successMessage,
  downloadLabel,
  outputFileName,
  outputMimeType = "application/pdf",
  accept = "application/pdf",
  maxFiles = 10,
}: ToolPageClientProps) {
  const [status, setStatus] = useState<ToolStatus>("upload");
  const [errorMsg, setErrorMsg] = useState("");
  const [progress, setProgress] = useState(0);
  const resultRef = useRef<Uint8Array | null>(null);
  const fileNameRef = useRef<string>("");
  const { remaining, isLimitReached, incrementUsage, usageCount, maxFreeUses } = useUsage();

  const handleFilesAccepted = async (files: File[]) => {
    if (isLimitReached) return;
    setStatus("processing");
    setProgress(10);
    setErrorMsg("");

    try {
      const processor = getProcessor(toolSlug);
      if (!processor) throw new Error("Tool not available");

      // Simulate initial progress
      setProgress(30);
      
      const result = await processor(files);
      setProgress(90);

      resultRef.current = result;
      const baseName = files[0].name.replace(/\.[^.]+$/, "");
      
      let ext = "pdf";
      if (!outputMimeType.includes("pdf")) {
        if (outputMimeType.includes("wordprocessing")) ext = "docx";
        else if (outputMimeType.includes("spreadsheet")) ext = "xlsx";
        else if (outputMimeType.includes("presentation")) ext = "pptx";
        else if (outputMimeType.includes("image/jpeg") || outputMimeType.includes("jpg")) ext = "jpg";
        else if (outputMimeType.includes("zip")) ext = "zip";
        else ext = "bin";
      }

      fileNameRef.current = outputFileName || `${baseName}_${toolSlug.replace(/-/g, "_")}.${ext}`;

      setProgress(100);
      incrementUsage();
      setStatus("complete");
    } catch (err) {
      console.error("Processing error:", err);
      setErrorMsg(err instanceof Error ? err.message : "An unexpected error occurred");
      setStatus("error");
    }
  };

  const handleDownload = () => {
    if (!resultRef.current) return;
    const blob = new Blob([new Uint8Array(resultRef.current)], { type: outputMimeType });
    saveAs(blob, fileNameRef.current);
  };

  const handleReset = () => {
    setStatus("upload");
    setProgress(0);
    setErrorMsg("");
    resultRef.current = null;
    fileNameRef.current = "";
  };

  return (
    <ToolPageLayout title={toolName} description={toolDescription}>
      {/* Usage Banner */}
      {!isLimitReached && remaining <= 5 && status === "upload" && (
        <div className="w-full max-w-4xl mx-auto mb-6 flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-800 px-5 py-3 rounded-xl text-sm animate-fade-in">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>
            You have <strong>{remaining} free uses</strong> remaining today.{" "}
            <Link href="/pricing" className="text-brand-600 font-semibold underline underline-offset-2">
              Upgrade to Premium
            </Link>{" "}
            for unlimited access.
          </span>
        </div>
      )}

      {/* LIMIT REACHED */}
      {isLimitReached && status === "upload" && (
        <div className="w-full max-w-2xl mx-auto min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-amber-300 shadow-sm p-12 text-center animate-fade-in">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6">
            <Crown className="w-10 h-10 text-amber-600" />
          </div>
          <h3 className="text-2xl font-bold text-surface-900 mb-3">Daily free limit reached</h3>
          <p className="text-surface-500 mb-2 max-w-md">
            You&apos;ve used all <strong>{maxFreeUses} free tasks</strong> for today. 
            Upgrade now for unlimited access.
          </p>
          <p className="text-surface-400 text-sm mb-8">No account required — premium starts at just $2.99/mo.</p>
          <Link href="/pricing" className="bg-gradient-to-r from-brand-600 to-accent-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-brand-500/20 hover:scale-105 transition-all">
            Upgrade to Premium
          </Link>
        </div>
      )}

      {/* Upload State */}
      {!isLimitReached && status === "upload" && (
        <Dropzone
          onFilesAccepted={handleFilesAccepted}
          accept={accept}
          maxFiles={maxFiles}
          title="Drop your files here"
          subtitle="or click to browse — no account needed"
        />
      )}

      {/* Processing State */}
      {status === "processing" && (
        <div className="w-full max-w-2xl mx-auto min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border border-surface-200 shadow-sm p-12">
          <Loader2 className="w-16 h-16 text-brand-500 animate-spin mb-6" />
          <h3 className="text-2xl font-bold text-surface-900 mb-2">{processingMessage}</h3>
          <p className="text-surface-500">This will only take a moment...</p>
          <div className="w-full max-w-sm mt-8 bg-surface-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-500 to-accent-500 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-surface-400 mt-3">{progress}% complete</p>
        </div>
      )}

      {/* Complete State with REAL download */}
      {status === "complete" && (
        <div className="w-full max-w-2xl mx-auto min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-emerald-500/20 shadow-sm p-12 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500" />
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h3 className="text-3xl font-bold text-surface-900 mb-2">{successMessage}</h3>
          <p className="text-surface-500 mb-2 max-w-md text-center">
            Your file is ready to download. Files are automatically deleted after 2 hours.
          </p>
          <p className="text-surface-400 text-sm mb-8">{remaining} free uses remaining today</p>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-emerald-600/20 transition-all hover:scale-105 cursor-pointer mb-4"
          >
            <FileDown className="w-6 h-6" />
            {downloadLabel}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-surface-500 hover:text-surface-900 font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Process another file
          </button>
        </div>
      )}

      {/* Error State */}
      {status === "error" && (
        <div className="w-full max-w-2xl mx-auto min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-red-200 shadow-sm p-12 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-2xl font-bold text-surface-900 mb-2">Something went wrong</h3>
          <p className="text-surface-500 mb-8 max-w-md">{errorMsg || "Please try again with a different file."}</p>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-bold transition-all cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
        </div>
      )}
    </ToolPageLayout>
  );
}
