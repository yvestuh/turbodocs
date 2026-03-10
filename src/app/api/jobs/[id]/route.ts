import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    const { data: job, error } = await supabase
      .from("jobs")
      .select(`
        *,
        result_file:result_file_id (
          id,
          original_name,
          size_bytes,
          mime_type
        )
      `)
      .eq("id", id)
      .single();

    if (error) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    return NextResponse.json({ job });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
