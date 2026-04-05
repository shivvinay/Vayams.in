"use client";

import { useEffect, useState } from "react";
import Player from "../components/Player";
import AudioToggle from "../components/AudioControls";

type HistorySong = {
  _id: string;
  name: string;
  title: string;
  url?: string;
  mimeType?: string;
  size?: number;
  objectName: string;
  playlistId?: any;
  timestamp: number;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<HistorySong[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("history") || "[]");

    const sorted = stored.sort(
      (a: HistorySong, b: HistorySong) => b.timestamp - a.timestamp,
    );

    setHistory(sorted);
  }, []);

  // 🔥 SAME preview logic as SongList
  const renderPreview = (song: HistorySong) => {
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
          {/* <audio
            id={song._id}
            controls
            className="w-full rounded-md border"
            src={song.url}
            onPlay={(e) => {
              document.querySelectorAll("audio").forEach((a) => {
                if (a !== e.currentTarget)
                  (a as HTMLAudioElement).pause();
              });
            }}
          /> */}
          <AudioToggle song={song} />

        </div>
      );
    }

    return (
      <a href={song.url} target="_blank" className="text-blue-500 underline">
        Open file
      </a>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-200 text-black px-4 sm:px-6 md:px-10 py-6 flex flex-col items-center">
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center">
        🎧 Recently Played
      </h2>

      {/* SONG LIST */}
      <ul className="flex flex-col gap-6 w-full max-w-5xl">
        {history.length === 0 ? (
          <p className="text-center text-gray-500">No songs played yet</p>
        ) : (
          history.map((song) => (
            <li
              key={song._id}
              className="bg-white/80 border shadow rounded-xl p-4 flex flex-col items-center gap-3"
            >
              {/* Song Name */}
              <p className="font-semibold text-center break-all">{song.name}</p>

              {/* Preview */}
              <div className="w-full flex justify-center">
                <AudioToggle song={song} />
                
              </div>

              {/* Info */}
              <div className="flex gap-4 text-sm text-gray-600 flex-wrap justify-center">
                <p className="bg-gray-100 px-2 py-1 rounded">
                  {song.mimeType || "Unknown"}
                </p>

                <p className="bg-gray-100 px-2 py-1 rounded">
                  {song.size ? `${song.size} bytes` : "Unknown"}
                </p>

                <p className="bg-gray-100 px-2 py-1 rounded">
                  {song.playlistId?.name || "No Playlist"}
                </p>
              </div>

              {/* Time */}
              <p className="text-xs text-gray-500">
                {new Date(song.timestamp).toLocaleString()}
              </p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
