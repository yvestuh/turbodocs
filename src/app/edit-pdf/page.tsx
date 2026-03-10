import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "Edit PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="edit-pdf"
      toolName="Edit PDF"
      toolDescription="Edit text, images, and links directly in your PDF. No conversion needed."
      processingMessage="Preparing editor..."
      successMessage="PDF Saved Successfully!"
      downloadLabel="Download Edited PDF"
    />
  );
}
