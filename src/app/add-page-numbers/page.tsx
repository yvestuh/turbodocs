import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Add Page Numbers - TurboDocs" };

export default function AddPageNumbersPage() {
  return (
    <ToolPageClient
      toolSlug="add-page-numbers"
      toolName="Add Page Numbers"
      toolDescription="Automatically add page numbers to your PDF in any position and style."
      processingMessage="Adding page numbers..."
      successMessage="Page Numbers Added Successfully!"
      downloadLabel="Download Numbered PDF"
    />
  );
}
