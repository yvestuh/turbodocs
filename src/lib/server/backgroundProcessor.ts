import { createClient } from "@/utils/supabase/server";
import { downloadFile, uploadFile } from "@/lib/storage/s3";
import { processTool } from "./toolProcessor";

/**
 * Executes a document processing job in the background.
 * Fetches inputs from S3, processes using toolProcessor, 
 * uploads result to S3, and updates Supabase.
 */
export async function runJob(jobId: string) {
  const supabase = await createClient(); // Note: needs to be able to bypass RLS or use service role for worker
  
  try {
    // 1. Mark as processing
    await supabase.from("jobs").update({ status: "processing" }).eq("id", jobId);

    // 2. Fetch Job Details and Input Files
    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", jobId)
      .single();

    if (jobError || !job) throw new Error("Job not found");

    // Fetch details of input files
    const { data: files, error: filesError } = await supabase
      .from("files")
      .select("*")
      .in("id", job.input_file_ids);

    if (filesError || !files || files.length === 0) throw new Error("Input files not found");

    // 3. Download Files from S3
    const buffers = await Promise.all(
      files.map(f => downloadFile(f.storage_path))
    );

    // 4. Process using chosen tool
    const resultBuffer = await processTool(job.tool_used, buffers);

    // 5. Upload Result to S3
    const { objectKey, fileId: resultFileId } = await uploadFile(
      resultBuffer, 
      `result-${job.tool_used}.pdf`, 
      "application/pdf"
    );

    // 6. Record processed file in metadata table
    const { data: resultFile, error: resultFileError } = await supabase
      .from("files")
      .insert({
        id: resultFileId,
        user_id: job.user_id,
        original_name: `turbodocs-${job.tool_used}.pdf`,
        storage_path: objectKey,
        size_bytes: resultBuffer.length,
        mime_type: "application/pdf",
        is_processed_result: true,
        expires_at: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(), // 2 hours
      })
      .select()
      .single();

    if (resultFileError) throw resultFileError;

    // 7. Complete Job
    await supabase
      .from("jobs")
      .update({
        status: "completed",
        result_file_id: resultFile.id,
        completed_at: new Date().toISOString()
      })
      .eq("id", jobId);

  } catch (err: any) {
    console.error(`Job [${jobId}] failed:`, err);
    await supabase
      .from("jobs")
      .update({
        status: "failed",
        error_message: err.message
      })
      .eq("id", jobId);
  }
}
