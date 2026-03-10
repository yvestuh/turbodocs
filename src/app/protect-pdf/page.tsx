import { ToolPageClient } from "@/components/tools/ToolPageClient";

export const metadata = { title: "Protect PDF - TurboDocs" };

export default function ProtectPdfPage() {
  return (
    <ToolPageClient
      toolSlug="protect-pdf"
      toolName="Protect PDF"
      toolDescription="Encrypt your PDF with a password to prevent unauthorized access."
      processingMessage="Encrypting your PDF..."
      successMessage="PDF Protected Successfully!"
      downloadLabel="Download Protected PDF"
    />
  );
}
