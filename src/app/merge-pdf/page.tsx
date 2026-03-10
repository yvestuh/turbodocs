import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Merge PDF - TurboDocs" };

export default function MergePdfPage() {
  return (
    <ToolPageClient
      toolSlug="merge-pdf"
      toolName="Merge PDF"
      toolDescription="Combine PDFs in the order you want with the easiest PDF merger available."
      processingMessage="Merging your PDFs..."
      successMessage="PDFs Merged Successfully!"
      downloadLabel="Download Merged PDF"
      maxFiles={20}
    />
  );
}
