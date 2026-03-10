import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Rotate PDF - TurboDocs" };

export default function RotatePdfPage() {
  return (
    <ToolPageClient
      toolSlug="rotate-pdf"
      toolName="Rotate PDF"
      toolDescription="Rotate PDF pages to the correct orientation. Fix scanned or sideways documents."
      processingMessage="Rotating your PDF..."
      successMessage="PDF Rotated Successfully!"
      downloadLabel="Download Rotated PDF"
    />
  );
}
