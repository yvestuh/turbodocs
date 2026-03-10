import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { downloadFile } from "@/lib/storage/s3";

/**
 * Endpoint to download processed result files.
 * Checks for authentication and ownership.
 */

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: fileId } = await params;
    const supabase = await createClient();
    
    // 1. Check Auth (Allow anyone for guest-uploaded files if that's the policy,
    // otherwise verify user ownership)
    const { data: { session } } = await supabase.auth.getSession();
    
    const { data: file, error } = await supabase
      .from("files")
      .select("*")
      .eq("id", fileId)
      .single();

    if (error || !file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // 2. Simple Ownership Check
    if (file.user_id && file.user_id !== session?.user?.id) {
       return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // 3. Download from S3 / Cloudflare R2
    const buffer = await downloadFile(file.storage_path);

    // 4. Stream Response
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": file.mime_type || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${file.original_name}"`,
        "Content-Length": file.size_bytes.toString(),
      },
    });

  } catch (error: any) {
    console.error("File download error:", error);
    return NextResponse.json({ error: error.message || "Failed to download file" }, { status: 500 });
  }
}
