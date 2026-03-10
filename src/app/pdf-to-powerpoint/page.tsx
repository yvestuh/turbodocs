import { ToolPageClient } from "@/components/tools/ToolPageClient";
export const metadata = { title: "PDF to PowerPoint - TurboDocs" };
export default function Page() {
  return (
    <ToolPageClient
      toolSlug="pdf-to-powerpoint"
      toolName="PDF to PowerPoint"
      toolDescription="Convert your PDFs into editable PowerPoint presentations."
      processingMessage="Converting to PowerPoint..."
      successMessage="Converted Successfully!"
      downloadLabel="Download PowerPoint"
      outputMimeType="application/vnd.openxmlformats-officedocument.presentationml.presentation"
    />
  );
}
