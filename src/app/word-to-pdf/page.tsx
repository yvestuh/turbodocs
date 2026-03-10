import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Word to PDF - TurboDocs" };

export default function WordToPdfPage() {
  return (
    <ToolPageClient
      toolSlug="word-to-pdf"
      toolName="Word to PDF"
      toolDescription="Convert your Word documents (.docx, .doc) into professional PDF files instantly."
      processingMessage="Converting to PDF..."
      successMessage="Converted Successfully!"
      downloadLabel="Download PDF"
      accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    />
  );
}
