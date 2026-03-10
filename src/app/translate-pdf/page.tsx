import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "Translate PDF - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="translate-pdf"
      toolName="Translate PDF"
      toolDescription="Translate your entire PDF document to another language while preserving layout."
      processingMessage="Translating document..."
      successMessage="Translation Complete!"
      downloadLabel="Download Translated PDF"
    />
  );
}
