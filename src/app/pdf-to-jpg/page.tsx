import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "PDF to JPG - TurboDocs" };

export default function PdfToJpgPage() {
  return (
    <ToolPageClient
      toolSlug="pdf-to-jpg"
      toolName="PDF to JPG"
      toolDescription="Convert each page of your PDF to a high-quality JPG image."
      processingMessage="Extracting images..."
      successMessage="Images Extracted Successfully!"
      downloadLabel="Download JPG Images (ZIP)"
      outputMimeType="application/zip"
    />
  );
}
