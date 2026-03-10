import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Compress PDF - TurboDocs" };

export default function CompressPdfPage() {
  return (
    <ToolPageClient
      toolSlug="compress-pdf"
      toolName="Compress PDF"
      toolDescription="Reduce your PDF file size without losing quality. Perfect for email."
      processingMessage="Compressing your PDF..."
      successMessage="PDF Compressed Successfully!"
      downloadLabel="Download Compressed PDF"
    />
  );
}
