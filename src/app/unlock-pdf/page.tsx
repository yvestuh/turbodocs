import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Unlock PDF - TurboDocs" };

export default function UnlockPdfPage() {
  return (
    <ToolPageClient
      toolSlug="unlock-pdf"
      toolName="Unlock PDF"
      toolDescription="Remove passwords and restrictions from your PDF files."
      processingMessage="Unlocking your PDF..."
      successMessage="PDF Unlocked Successfully!"
      downloadLabel="Download Unlocked PDF"
    />
  );
}
