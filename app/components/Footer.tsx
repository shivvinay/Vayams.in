"use client";

import { useContext } from "react";
import { AudioContext } from "@/context/AudioContext";
import { Play, Pause } from "lucide-react";

type Song = {
  _id: string;
  name: string;
  title: string;
  url?: string;
  mimeType?: string;
  size?: number;
  objectName: string;
  playlistId?: any; // populated object (has name)
};


export default function GlobalPlayer() {
  const ctx = useContext(AudioContext);

  // ✅ HIDE IF NO SONG
  if (!ctx || !ctx.currentSrc) return null;

  const formatTime = (sec: number) => {
    if (!sec) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-3 shadow-lg z-50">

      {/* TOP ROW */}
      <div className="flex items-center justify-between gap-3">

        {/* SONG NAME */}
        <p className="text-xs truncate max-w-[50%]">
          🎧 {ctx.currentSong?.name || ""}
        </p>
        

      </div>

      {/* 🎯 PROGRESS BAR */}
      <div className="mt-2">
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent =
              (e.clientX - rect.left) / rect.width;
            ctx.seekTo(percent);
          }}
          className="w-full h-1.5 bg-gray-700 rounded cursor-pointer"
        >
          <div
            className="h-1.5 bg-orange-500 rounded"
            style={{ width: `${ctx.progress * 100}%` }}
          />
        </div>
      </div>

      {/* CONTROLS + TIME */}
      <div className="flex items-center justify-between w-full mt-2">

        {/* LEFT: current time */}
        <span className="text-xs">{formatTime(ctx.currentTime)}</span>

        {/* CENTER: controls */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => ctx.seek(-10)}
            className="text-xs bg-gray-700 px-2 py-1 rounded hover:bg-gray-600"
          >
            ⏪ 10s
          </button>

          <button
            onClick={ctx.toggle}
            className="bg-orange-500 p-2 rounded-full hover:bg-orange-400"
          >
            {ctx.isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <button
            onClick={() => ctx.seek(10)}
            className="text-xs bg-gray-700 px-2 py-1 rounded hover:bg-gray-600"
          >
            10s ⏩
          </button>

        </div>

        {/* RIGHT: duration */}
        <span className="text-xs">{formatTime(ctx.duration)}</span>

      </div>
    </div>
  );
}