import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "PDF to Word - TurboDocs" };

export default function PdfToWordPage() {
  return (
    <ToolPageClient
      toolSlug="pdf-to-word"
      toolName="PDF to Word"
      toolDescription="Convert your PDF files into editable Word documents with high accuracy."
      processingMessage="Converting to Word..."
      successMessage="Converted Successfully!"
      downloadLabel="Download Word Document"
      outputMimeType="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    />
  );
}
