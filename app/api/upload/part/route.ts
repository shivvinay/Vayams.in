import { NextResponse } from "next/server";
import { UploadPartCommand } from "@aws-sdk/client-s3";
import { s3 } from "@/lib/minio";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;
    const uploadId = formData.get("uploadId") as string;
    const objectName = formData.get("objectName") as string;
    const partNumber = Number(formData.get("partNumber"));

    if (!file || !uploadId || !partNumber) {
      return NextResponse.json({ error: "missing fields" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const command = new UploadPartCommand({
      Bucket: "vayam",
      Key: objectName,
      UploadId: uploadId,
      PartNumber: partNumber,
      Body: buffer,
    });

    const res = await s3.send(command);

    return NextResponse.json({
      ETag: res.ETag,
      partNumber,
    });
  } catch (err) {
    console.error("part upload error:", err);
    return NextResponse.json({ error: "part failed" }, { status: 500 });
  }
}
