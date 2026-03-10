import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "PowerPoint to PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="powerpoint-to-pdf"
      toolName="PowerPoint to PDF"
      toolDescription="Convert your PowerPoint presentations (.pptx) into PDF files instantly."
      processingMessage="Converting presentation..."
      successMessage="Converted Successfully!"
      downloadLabel="Download PDF"
      accept=".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
    />
  );
}
