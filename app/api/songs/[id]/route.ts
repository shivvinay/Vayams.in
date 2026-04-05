import { connectDB } from "@/lib/database";
import { Song } from "@/model/song.model";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  await connectDB();
  await Song.findByIdAndDelete(id);

  return NextResponse.json({
    message: "Song deleted successfully",
  });
}