import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "PDF to Excel - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="pdf-to-excel"
      toolName="PDF to Excel"
      toolDescription="Extract tables and data from PDFs into editable Excel spreadsheets."
      processingMessage="Extracting data..."
      successMessage="Converted Successfully!"
      downloadLabel="Download Excel Spreadsheet"
      outputMimeType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    />
  );
}
