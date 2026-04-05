"use client";
import { useEffect, useState, useMemo } from "react";
import { useSearchStore } from "../store/useSearchStore";
import AudioToggle from "../components/AudioControls";

type Song = {
  _id: string;
  name: string;
  url?: string;
  mimeType?: string;
  size?: number;
  objectName: string;
  playlistId?: any;
};

type Playlist = {
  _id: string;
  name: string;
};

export default function SongList() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const { query } = useSearchStore();

  useEffect(() => {
    fetchSongs();
    // fetchPlaylists();
  }, []);


  useEffect(() => {
  const stored = localStorage.getItem("views");
  if (stored) {
    setViews(JSON.parse(stored));
  }
}, []);

  const fetchSongs = async () => {
    const res = await fetch("/api/songs");
    const data = await res.json();
    setSongs(data.songs || []);
  };

  const fetchPlaylists = async () => {
    const res = await fetch("/api/playlist");
    const data = await res.json();
    setPlaylists(data.playlists || []);
  };

  // ✅ FILTER
  const filteredSongs = songs.filter((song) => {
    const songPlaylistId =
      typeof song.playlistId === "object"
        ? song.playlistId?._id
        : song.playlistId;

    const matchPlaylist = selectedPlaylist
      ? songPlaylistId?.toString() === selectedPlaylist.toString()
      : true;

    const q = query.toLowerCase();
    const matchSearch =
      song.name?.toLowerCase().includes(q) ||
      song.playlistId?.name?.toLowerCase().includes(q);

    return matchPlaylist && matchSearch;
  });

  // ✅ 🔥 PERFECT SHUFFLE (Fisher-Yates) + stable
  const shuffledSongs = useMemo(() => {
    const arr = [...filteredSongs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [filteredSongs]);

  const renderPreview = (song: Song) => {
    if (!song.url || !song.mimeType) {
      return <p className="text-gray-400">No preview available</p>;
    }

    if (song.mimeType.startsWith("image/")) {
      return (
        <img
          src={song.url}
          alt={song.name}
          className="w-40 sm:w-56 md:w-64 rounded-md border"
        />
      );
    }

    if (song.mimeType.startsWith("audio/")) {
      return (
        <div className="flex flex-col items-center gap-2 w-full max-w-xl">
          <AudioToggle song={song} />
          

          <div className="flex gap-3 sm:gap-4 flex-wrap justify-center">
           

            
          </div>
        </div>
      );
    };
    
    return (
      <a href={song.url} target="_blank" className="text-blue-500 underline">
        Open file
      </a>
    );
  };

  const [views, setViews] = useState<Record<string, number>>({});

  //const views = JSON.parse(localStorage.getItem("views") || "{}");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-200 text-black px-4 sm:px-6 md:px-10 py-6 flex flex-col items-center">
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center">
        🎵 Your Audio Library
      </h2>

      {/* PLAYLISTS */}
      <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 justify-center w-full max-w-6xl">
        <div
          onClick={() => setSelectedPlaylist(null)}
          className={`cursor-pointer px-4 py-2 rounded-xl border transition
          ${selectedPlaylist === null
              ? "bg-yellow-300"
              : "bg-white hover:bg-yellow-200"
            }`}
        >
          📁 All Songs
        </div>

        {playlists.map((playlist) => {
          const count = songs.filter(
            (song) =>
              song.playlistId?._id?.toString() === playlist._id.toString(),
          ).length;

          return (
            <div
              key={playlist._id}
              onClick={() => setSelectedPlaylist(playlist._id)}
              className={`cursor-pointer px-4 py-2 rounded-xl border transition
              ${selectedPlaylist === playlist._id
                  ? "bg-blue-400 text-white"
                  : "bg-white hover:bg-blue-200"
                }`}
            >
              📁 {playlist.name}
            </div>
          );
        })}
      </div>

      {/* SONG LIST */}
      <ul className="flex flex-col gap-6 w-full max-w-5xl">
        {shuffledSongs.length === 0 ? (
          <p className="text-center text-gray-500">No matching songs found</p>
        ) : (
          shuffledSongs.map((song) => (
            <li
              key={song._id}
              className="bg-white/80 border shadow rounded-xl p-4 flex flex-col items-center gap-3"
            >
              <p className="font-semibold text-center break-all">{song.name}</p>

              <div className="w-full flex justify-center">
                {renderPreview(song)}
              </div>

              <div className="flex gap-4 text-sm text-gray-600 flex-wrap justify-center">
                <p className="bg-gray-100 px-2 py-1 rounded">
                  {song.mimeType || "Unknown"}
                </p>
                <p className="bg-gray-100 px-2 py-1 rounded">
                  {song.size ? `${song.size} bytes` : "Unknown"}
                </p>
                <p className="text-sm text-gray-500">
                  {/*👁️ {song.url ? views[song.url] || 0 : 0} views */}
                  👁️ {song.url ? views[song.url] || 0 : 0} views
                </p>

              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
