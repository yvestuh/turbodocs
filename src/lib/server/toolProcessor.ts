import { 
  mergePdfs, splitPdf, compressPdf, rotatePdf, 
  protectPdf, addPageNumbers, addWatermark, organisePdf, 
  imageToPdf 
} from "./pdfEngine";

/**
 * Robust processing engine that chooses the right driver (Local vs ConvertAPI)
 * for the requested tool.
 */

const CONVERT_API_SECRET = process.env.CONVERT_API_SECRET;

export async function processTool(tool: string, files: Buffer[], metadata: any = {}): Promise<Buffer> {
  // --- 1. Tools Handled Locally (Fast/Free) ---
  switch (tool) {
    case 'merge-pdf':
      return Buffer.from(await mergePdfs(files));
    case 'split-pdf':
      return Buffer.from((await splitPdf(files[0]))[0]);
    case 'compress-pdf':
      return Buffer.from(await compressPdf(files[0]));
    case 'rotate-pdf':
      return Buffer.from(await rotatePdf(files[0], metadata.angle || 90));
    case 'protect-pdf':
      return Buffer.from(await protectPdf(files[0], metadata.password));
    case 'add-page-numbers':
      return Buffer.from(await addPageNumbers(files[0]));
    case 'add-watermark':
      return Buffer.from(await addWatermark(files[0], metadata.text || "TurboDocs"));
    case 'organise-pdf':
      return Buffer.from(await organisePdf(files[0], metadata.order || []));
    case 'jpg-to-pdf':
      return Buffer.from(await imageToPdf(files, files.map(_ => 'image/jpeg')));
  }

  // --- 2. Tools Handled via ConvertAPI (Conversions/OCR/Heavy Tasks) ---
  // Mapping tools to ConvertAPI formats
  const convertMap: Record<string, { from: string, to: string }> = {
    'word-to-pdf': { from: 'docx', to: 'pdf' },
    'excel-to-pdf': { from: 'xlsx', to: 'pdf' },
    'powerpoint-to-pdf': { from: 'pptx', to: 'pdf' },
    'html-to-pdf': { from: 'html', to: 'pdf' },
    'pdf-to-word': { from: 'pdf', to: 'docx' },
    'pdf-to-excel': { from: 'pdf', to: 'xlsx' },
    'pdf-to-powerpoint': { from: 'pdf', to: 'pptx' },
    'pdf-to-jpg': { from: 'pdf', to: 'jpg' },
    'pdf-to-pdfa': { from: 'pdf', to: 'pdfa' },
    'ocr-pdf': { from: 'pdf', to: 'pdf' }, // ConvertAPI treats OCR as PDF to PDF conversion with OCR param
    'translate-pdf': { from: 'pdf', to: 'pdf' },
  };

  const config = convertMap[tool];
  if (!config) {
    throw new Error(`Tool "${tool}" is not yet implemented.`);
  }

  if (!CONVERT_API_SECRET || CONVERT_API_SECRET === 'your-convert-api-key') {
    throw new Error(`Cloud processing for "${tool}" requires a valid CONVERT_API_SECRET.`);
  }

  // Performance Note: ConvertAPI handles large files well.
  const formData = new FormData();
  // Ensure we use a standard modern Blob.
  const blob = new Blob([new Uint8Array(files[0])]);
  formData.append('File', blob, 'input.pdf');

  let url = `https://v2.convertapi.com/convert/${config.from}/to/${config.to}?Secret=${CONVERT_API_SECRET}`;
  
  // Special Params
  if (tool === 'ocr-pdf') url += '&Ocr=true';
  if (tool === 'translate-pdf') url += `&TranslateTo=${metadata.language || 'es'}`;

  const response = await fetch(url, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('External API Error:', errorText);
    throw new Error(`External processing failed: ${response.statusText}`);
  }

  const data = await response.json();
  if (data.Files && data.Files.length > 0) {
    return Buffer.from(data.Files[0].FileData, 'base64');
  }

  throw new Error('Failed to retrieve result from processing engine.');
}
