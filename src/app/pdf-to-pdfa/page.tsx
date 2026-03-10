import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "PDF to PDF/A - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="pdf-to-pdfa"
      toolName="PDF to PDF/A"
      toolDescription="Convert your PDFs to the ISO-standardized PDF/A format for long-term archiving."
      processingMessage="Converting to PDF/A..."
      successMessage="Converted to PDF/A!"
      downloadLabel="Download PDF/A"
    />
  );
}
