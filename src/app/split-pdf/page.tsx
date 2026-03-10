import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Split PDF - TurboDocs" };

export default function SplitPdfPage() {
  return (
    <ToolPageClient
      toolSlug="split-pdf"
      toolName="Split PDF"
      toolDescription="Extract pages or split a large PDF into multiple smaller files."
      processingMessage="Splitting your PDF..."
      successMessage="PDF Split Successfully!"
      downloadLabel="Download Split Files"
    />
  );
}
