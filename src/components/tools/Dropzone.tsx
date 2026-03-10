"use client";

import { useState, useCallback } from "react";
import { UploadCloud, File as FileIcon, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropzoneProps {
  onFilesAccepted: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  maxSizeMB?: number;
  title?: string;
  subtitle?: string;
}

export function Dropzone({
  onFilesAccepted,
  accept = "application/pdf",
  maxFiles = 10,
  maxSizeMB = 50,
  title = "Choose PDF files",
  subtitle = "or drop PDFs here"
}: DropzoneProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    setError(null);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      validateAndAccept(droppedFiles);
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      validateAndAccept(selectedFiles);
    }
  }, []);

  const validateAndAccept = (files: File[]) => {
    if (files.length > maxFiles) {
      setError(`You can only upload up to ${maxFiles} files at once.`);
      return;
    }

    const validFiles = files.filter(file => {
      // Very basic validation - in production, check magic bytes
      const isCorrectType = file.type === accept || accept.includes(file.type);
      const isCorrectExtension = accept.includes(file.name.split('.').pop()?.toLowerCase() || "");
      
      return isCorrectType || isCorrectExtension;
    });

    if (validFiles.length !== files.length) {
      setError(`Some files were rejected. Please upload only ${accept} files.`);
      return;
    }

    const tooLargeFiles = validFiles.filter(file => file.size > maxSizeMB * 1024 * 1024);
    if (tooLargeFiles.length > 0) {
      setError(`Files must be smaller than ${maxSizeMB}MB.`);
      return;
    }

    onFilesAccepted(validFiles);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div 
        onDragEnter={handleDragEnter}
        onDragOver={handleDragEnter} // Needed to allow drop
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative flex flex-col items-center justify-center w-full min-h-[400px] p-12 transition-all duration-300",
          "border-2 border-dashed rounded-3xl cursor-pointer group bg-white",
          isDragActive 
            ? "border-brand-500 bg-brand-50 shadow-xl shadow-brand-500/10 scale-[1.02]" 
            : "border-surface-200 hover:border-brand-400 hover:bg-surface-50"
        )}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
          onChange={handleFileInput}
          accept={accept}
          multiple={maxFiles > 1}
          aria-label="Upload files"
        />
        
        <div className={cn(
          "p-6 rounded-full mb-6 transition-colors duration-300",
          isDragActive ? "bg-brand-100 text-brand-600" : "bg-surface-100 text-surface-400 group-hover:bg-brand-50 group-hover:text-brand-500"
        )}>
          <UploadCloud className="w-12 h-12" />
        </div>
        
        <h3 className="text-3xl font-bold text-surface-900 mb-4">{title}</h3>
        <p className="text-lg text-surface-500 mb-8">{subtitle}</p>
        
        <button className={cn(
          "px-8 py-4 rounded-full font-bold text-lg shadow-md transition-all duration-300 z-10 pointer-events-none",
          isDragActive 
            ? "bg-brand-600 text-white shadow-brand-500/30 scale-105" 
            : "bg-surface-900 text-white hover:bg-brand-600 shadow-surface-900/20"
        )}>
          Select Files
        </button>

        {error && (
          <div className="absolute bottom-6 flex items-center gap-2 text-rose-600 bg-rose-50 px-4 py-2 rounded-lg text-sm animate-fade-in">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}
      </div>
      
      <div className="flex justify-center mt-6 text-sm text-surface-500 gap-6">
        <span className="flex items-center gap-2">
          <FileIcon className="w-4 h-4" /> Max {maxSizeMB}MB per file
        </span>
        <span>•</span>
        <span>Drag and drop supported</span>
        <span>•</span>
        <span>End-to-End Encrypted</span>
      </div>
    </div>
  );
}
