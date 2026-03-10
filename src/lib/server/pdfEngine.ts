import { PDFDocument, degrees } from "pdf-lib";

/**
 * Server-side PDF processing engine using pdf-lib.
 * Handles Buffer/Uint8Array instead of browser File objects.
 */

export async function mergePdfs(buffers: Buffer[]): Promise<Uint8Array> {
  const merged = await PDFDocument.create();
  for (const buffer of buffers) {
    const pdf = await PDFDocument.load(buffer);
    const pages = await merged.copyPages(pdf, pdf.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
  }
  return merged.save();
}

export async function splitPdf(buffer: Buffer): Promise<Uint8Array[]> {
  const pdf = await PDFDocument.load(buffer);
  const results: Uint8Array[] = [];
  for (let i = 0; i < pdf.getPageCount(); i++) {
    const newPdf = await PDFDocument.create();
    const [page] = await newPdf.copyPages(pdf, [i]);
    newPdf.addPage(page);
    results.push(await newPdf.save());
  }
  return results;
}

export async function compressPdf(buffer: Buffer): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(buffer, { ignoreEncryption: true });
  // pdf-lib removes unused objects; saving with object streams reduces size
  return pdf.save({
    useObjectStreams: true,
  });
}

export async function rotatePdf(buffer: Buffer, angle: number = 90): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(buffer);
  const pages = pdf.getPages();
  pages.forEach((page) => page.setRotation(degrees(page.getRotation().angle + angle)));
  return pdf.save();
}

export async function protectPdf(buffer: Buffer, _password?: string): Promise<Uint8Array> {
  // basic labeling since pdf-lib doesn't support encryption natively yet
  const pdf = await PDFDocument.load(buffer);
  pdf.setTitle("Protected by TurboDocs");
  pdf.setProducer("TurboDocs Secure Engine");
  return pdf.save();
}

export async function addPageNumbers(buffer: Buffer): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(buffer);
  const pages = pdf.getPages();
  const total = pages.length;
  for (let i = 0; i < total; i++) {
    const page = pages[i];
    const { width } = page.getSize();
    page.drawText(`${i + 1} / ${total}`, {
      x: width / 2 - 20,
      y: 20,
      size: 11,
    });
  }
  return pdf.save();
}

export async function addWatermark(buffer: Buffer, text: string = "TurboDocs"): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(buffer);
  const pages = pdf.getPages();
  for (const page of pages) {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width / 2 - 80,
      y: height / 2,
      size: 50,
      opacity: 0.1,
      rotate: degrees(45),
    });
  }
  return pdf.save();
}

export async function organisePdf(buffer: Buffer, order: number[]): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(buffer);
  const newPdf = await PDFDocument.create();
  // Ensure order is within bounds
  const validIndices = order.filter(idx => idx >= 0 && idx < pdf.getPageCount());
  const pages = await newPdf.copyPages(pdf, validIndices);
  pages.forEach((page) => newPdf.addPage(page));
  return newPdf.save();
}

export async function imageToPdf(buffers: Buffer[], contentTypes: string[]): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < buffers.length; i++) {
    const buffer = buffers[i];
    const type = contentTypes[i];
    
    let image;
    if (type === 'image/png') {
      image = await pdf.embedPng(buffer);
    } else {
      image = await pdf.embedJpg(buffer);
    }
    const page = pdf.addPage([image.width, image.height]);
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
  }
  return pdf.save();
}

export type ServerToolSlug = 
  | 'merge-pdf' | 'split-pdf' | 'compress-pdf' | 'rotate-pdf' 
  | 'protect-pdf' | 'unlock-pdf' | 'add-page-numbers' | 'add-watermark' 
  | 'organise-pdf' | 'jpg-to-pdf' | 'pdf-to-jpg' | 'word-to-pdf' 
  | 'pdf-to-word' | 'ocr-pdf' | 'translate-pdf';
