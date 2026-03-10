import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Add Watermark - TurboDocs" };

export default function AddWatermarkPage() {
  return (
    <ToolPageClient
      toolSlug="add-watermark"
      toolName="Add Watermark"
      toolDescription="Stamp text or image watermarks on your PDF pages to protect your content."
      processingMessage="Adding watermark..."
      successMessage="Watermark Added Successfully!"
      downloadLabel="Download Watermarked PDF"
    />
  );
}
