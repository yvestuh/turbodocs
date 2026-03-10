import { NextResponse } from 'next/server';
import { generateUploadUrl } from '@/lib/storage/s3';
// import { createClient } from '@/utils/supabase/server'; // for auth

export async function POST(request: Request) {
  try {
    // 1. Verify User (Optional for guest limit logic handled in DB or here)
    // const supabase = await createClient();
    // const { data: { user } } = await supabase.auth.getUser();

    const body = await request.json();
    const { filename, contentType } = body;

    if (!filename || !contentType) {
      return NextResponse.json(
        { error: 'Filename and contentType are required' },
        { status: 400 }
      );
    }

    // 2. Generate securely signed S3 / Cloudflare R2 Upload URL
    const { signedUrl, objectKey, fileId } = await generateUploadUrl(filename, contentType);

    // 3. (Future Step) Log the pending file in Supabase `files` table here
    // ...

    return NextResponse.json({
      url: signedUrl,
      fileId,
      objectKey
    });

  } catch (error) {
    console.error('Error generating upload URL:', error);
    return NextResponse.json(
      { error: 'Failed to generate upload URL' },
      { status: 500 }
    );
  }
}
