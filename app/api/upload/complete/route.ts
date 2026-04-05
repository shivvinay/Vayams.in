import { NextResponse } from "next/server";
import { CompleteMultipartUploadCommand } from "@aws-sdk/client-s3";
import { s3 } from "@/lib/minio";

export async function POST(req: Request) {
  try {
    // 1️⃣ Parse body (same discipline as upload route)
    const body = await req.json();

    const uploadId = body?.uploadId;
    const objectName = body?.objectName;
    const parts = body?.parts;

    // 2️⃣ Validation (VERY IMPORTANT)
    if (!uploadId || !objectName || !Array.isArray(parts)) {
      return NextResponse.json(
        { error: "Invalid complete payload" },
        { status: 400 }
      );
    }

    // 3️⃣ Sanitize + normalize parts (THIS WAS MISSING)
    const cleanParts = parts
      .map((p: any) => ({
        PartNumber: Number(p.PartNumber),
        ETag: String(p.ETag).replace(/"/g, ""),
      }))
      .sort((a, b) => a.PartNumber - b.PartNumber);

    // 4️⃣ Final safety check
    if (cleanParts.length === 0) {
      return NextResponse.json(
        { error: "No parts provided" },
        { status: 400 }
      );
    }

    // 5️⃣ Complete multipart upload (equivalent of PutObject)
    await s3.send(
      new CompleteMultipartUploadCommand({
        Bucket: "vayam",
        Key: objectName,
        UploadId: uploadId,
        MultipartUpload: {
          Parts: cleanParts,
        },
      })
    );

    // 6️⃣ Success response (same style as upload route)
    return NextResponse.json({
      success: true,
      objectName,
      url: `https://minio.vayams.in/vayam/${objectName}`,
    });

  } catch (error: any) {
    // 7️⃣ Error handling (same discipline)
    console.error("Multipart complete error:", error);

    return NextResponse.json(
      { error: error?.message || "Complete upload failed" },
      { status: 500 }
    );
  }
}
