import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { v4 as uuidv4 } from "uuid";
import { runJob } from "@/lib/server/backgroundProcessor";

// This is the "Job Enqueue" endpoint.
// For true scalability, this would push to a Redis Queue (SQS) 
// and a worker would pick it up. In this sample, we'll start 
// the process in the "background" and return the job_id.

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id;

    const body = await req.json();
    const { tool, inputFiles } = body; // inputFiles is array of File IDs in S3

    if (!tool || !inputFiles || !Array.isArray(inputFiles)) {
      return NextResponse.json({ error: "Missing required fields: tool, inputFiles" }, { status: 400 });
    }

    // 1. Check Usage Limits
    // (Logic for guest/free/premium limits would go here)
    
    // 2. Create Job Entry
    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .insert({
        id: uuidv4(),
        user_id: userId,
        tool_used: tool,
        input_file_ids: inputFiles, // IDs referencing files table
        status: "pending",
      })
      .select()
      .single();

    if (jobError) throw jobError;

    // 3. Initiate background processing
    // We launch this without awaiting it because it performs long-running 
    // network calls to S3 and external APIs.
    runJob(job.id).catch(console.error);
    
    // For now, we return the job_id.
    return NextResponse.json({
      message: "Job created and processing started.",
      job_id: job.id,
      status: job.status
    });

  } catch (error: any) {
    console.error("Job creation error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
