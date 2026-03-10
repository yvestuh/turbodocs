import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "Excel to PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="excel-to-pdf"
      toolName="Excel to PDF"
      toolDescription="Convert your Excel spreadsheets (.xlsx) into clean PDF documents."
      processingMessage="Converting spreadsheet..."
      successMessage="Converted Successfully!"
      downloadLabel="Download PDF"
      accept=".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    />
  );
}
