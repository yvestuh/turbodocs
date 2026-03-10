import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { v4 as uuidv4 } from "uuid";

// Configure S3 for Cloudflare R2 or standard AWS S3
const s3 = new S3Client({
  region: process.env.AWS_REGION || "auto",
  endpoint: process.env.AWS_ENDPOINT, // e.g. https://<id>.r2.cloudflarestorage.com
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export async function generateUploadUrl(fileName: string, contentType: string) {
  const fileId = uuidv4();
  const extension = fileName.split('.').pop() || 'pdf';
  const objectKey = `uploads/${fileId}.${extension}`;

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET_NAME!,
    Key: objectKey,
    ContentType: contentType,
  });

  // URL expires in 15 minutes
  const signedUrl = await getSignedUrl(s3, command, { expiresIn: 900 });

  return { signedUrl, objectKey, fileId };
}

export async function downloadFile(objectKey: string): Promise<Buffer> {
  const command = new GetObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET_NAME!,
    Key: objectKey,
  });
  const { Body } = await s3.send(command);
  if (!Body) throw new Error("File body not found in S3");
  const bytes = await Body.transformToByteArray();
  return Buffer.from(bytes);
}

export async function uploadFile(buffer: Buffer, originalName: string, contentType: string) {
  const fileId = uuidv4();
  const extension = originalName.split('.').pop() || 'pdf';
  const objectKey = `processed/${fileId}.${extension}`;

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET_NAME!,
    Key: objectKey,
    Body: buffer,
    ContentType: contentType,
  });

  await s3.send(command);

  return { objectKey, fileId };
}
