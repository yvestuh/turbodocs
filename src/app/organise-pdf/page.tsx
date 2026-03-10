import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "Organise PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="organise-pdf"
      toolName="Organise PDF"
      toolDescription="Reorder, delete, or rearrange pages in your PDF. Full control over your document."
      processingMessage="Organising pages..."
      successMessage="PDF Organised Successfully!"
      downloadLabel="Download Organised PDF"
    />
  );
}
