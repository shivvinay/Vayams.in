
import { connectDB } from "@/lib/database";
import { Playlist } from "@/model/playlist.model";
import { Song } from "@/model/song.model";



export async function GET() {
  await connectDB();

  const songs = await Song.find()
  //.populate("playlistId", "name") // Populate playlistId with the name field from the Playlist model
  //.lean()
  .sort({ createdAt: -1 });

  return Response.json({ songs });
}


export async function POST(req: Request) {
  await connectDB();

  const { name, url, mimeType, size, objectName, playlistId } = await req.json();

  if (!name || !url || !mimeType || !size || !objectName || (!playlistId) ) {
    return Response.json(
      { message: "Missing required fields" },
      { status: 400 }
    );
  }

  let finalPlaylistId = null;

  if (!playlistId) {
    const newplaylist = await Playlist.create({
      name: "Default Playlist",
      playlistId: "default-playlist-id",
    });
    finalPlaylistId = newplaylist._id;
  }
  else if (playlistId) {
    finalPlaylistId = playlistId;
  }


  const song = await Song.create({
    name,
    url,
    mimeType,
    size,
    objectName,
    playlistId: finalPlaylistId,
  });

  return Response.json({
    message: "Song created successfully",
    song,
  });
}
