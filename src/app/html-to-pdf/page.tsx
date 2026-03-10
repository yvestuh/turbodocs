import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "HTML to PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="html-to-pdf"
      toolName="HTML to PDF"
      toolDescription="Convert HTML web pages into pixel-perfect PDF documents."
      processingMessage="Converting page..."
      successMessage="Converted Successfully!"
      downloadLabel="Download PDF"
      accept=".html,.htm,text/html"
    />
  );
}
