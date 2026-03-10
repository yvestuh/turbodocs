import { NextRequest, NextResponse } from "next/server";
import { processTool } from "@/lib/server/toolProcessor";

/**
 * Universal synchronous REST API for TurboDocs tools.
 * Usage: POST /api/tools/merge-pdf
 * Payload: multipart/form-data with one or more 'files'
 */

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ tool: string }> }
) {
  try {
    const { tool } = await params;
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const metadataStr = formData.get("metadata") as string;
    let metadata = {};
    
    if (metadataStr) {
      try { metadata = JSON.parse(metadataStr); } catch { /* ignore */ }
    }

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided." }, { status: 400 });
    }

    // Convert browser Files to Buffers for processing
    const buffers = await Promise.all(
      files.map(async (f) => Buffer.from(await f.arrayBuffer()))
    );

    const resultBuffer = await processTool(tool, buffers, metadata);

    // Return the processed file directly
    return new NextResponse(resultBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="turbodocs-${tool}.pdf"`,
      },
    });

  } catch (error: any) {
    console.error(`Tool execution error [${error.message}]:`, error);
    return NextResponse.json(
      { error: error.message || "Processing failed" },
      { status: 500 }
    );
  }
}
