import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "JPG to PDF - TurboDocs" };

export default function JpgToPdfPage() {
  return (
    <ToolPageClient
      toolSlug="jpg-to-pdf"
      toolName="JPG to PDF"
      toolDescription="Convert your JPG images into a clean PDF document. Combine multiple images into one file."
      processingMessage="Converting images to PDF..."
      successMessage="PDF Created Successfully!"
      downloadLabel="Download PDF"
      accept=".jpg,.jpeg,.png,image/jpeg,image/png"
      maxFiles={20}
    />
  );
}
