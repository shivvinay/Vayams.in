import { connectDB } from "@/lib/database";
import { Playlist } from "@/model/playlist.model";
import { Song } from "@/model/song.model";


export async function GET() {
  await connectDB();

  const songs = await Song.find().sort({ createdAt: -1 });

  return Response.json({ songs });
}


export async function POST(req: Request) {
  await connectDB();

  const { name, url, mimeType, size, objectName, playlistId, newPlaylistName } = await req.json();

  if (!name || !url || !mimeType || !size || !objectName  ) {
    return Response.json(
      { message: "Missing required fields" },
      { status: 400 }
    );
  }

  let finalplaylistId = null;

  if (newPlaylistName) {
    const newPlaylist = await Playlist.create({
      name: newPlaylistName,
      playlistImg: null,
    });
    finalplaylistId = newPlaylist._id;
  }
  else if (playlistId) {
    finalplaylistId = playlistId;
  }

  

  const song = await Song.create({
    name,
    url,
    mimeType,
    size,
    objectName,
    playlistId: finalplaylistId ,
    //newPlaylistName,
  });

  return Response.json({
    message: "Song created successfully",
    song,
  });
}
