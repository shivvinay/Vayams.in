import { connectDB } from "@/lib/database";
import { Playlist } from "@/model/playlist.model";


export async function GET() {
    await connectDB();

    const playlists = await Playlist.find().sort({ createdAt: -1 });

    return Response.json({ playlists });
}

export async function POST(req: Request) {
    await connectDB();

    const { name, playlistId, playlistImg } = await req.json();

    if (!name) {
        return Response.json(
            { message: "Playlist name is required" },
            { status: 400 }
        );
    }

    const playlist = await Playlist.create({ name, playlistId, playlistImg });

    return Response.json({
        message: "Playlist created successfully",
        playlist,
    });
}