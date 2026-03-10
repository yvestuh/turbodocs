import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "OCR PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="ocr-pdf"
      toolName="OCR PDF"
      toolDescription="Extract text from scanned PDFs and images using optical character recognition."
      processingMessage="Recognising text..."
      successMessage="Text Extracted Successfully!"
      downloadLabel="Download Searchable PDF"
    />
  );
}
