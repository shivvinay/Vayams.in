import { NextResponse } from "next/server";
import { CreateMultipartUploadCommand } from "@aws-sdk/client-s3";
import { s3 } from "@/lib/minio";

export async function POST(req: Request) {
  try {
    const { fileName, fileType } = await req.json();

    const objectName = `${Date.now()}-${fileName}`;

    const command = new CreateMultipartUploadCommand({
      Bucket: "vayam",
      Key: objectName,
      ContentType: fileType || "application/octet-stream",
    });

    const res = await s3.send(command);

    return NextResponse.json({
      uploadId: res.UploadId,
      objectName,
    });
  } catch (err) {
    console.error("init error:", err);
    return NextResponse.json({ error: "init failed" }, { status: 500 });
  }
}
