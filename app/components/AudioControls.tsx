"use client";

import { useContext } from "react";
import { AudioContext } from "@/context/AudioContext";

type AudioToggleProps = {
  song: {
    _id: string;
    name: string;
    url?: string;
  };
};

export default function AudioToggle({ song }: AudioToggleProps) {
  const ctx = useContext(AudioContext);
  if (!ctx) return null;

  return (
    <div className="flex gap-4 mt-4 items-center justify-center flex-wrap">
      {/* {song.name.split("/").pop()} */}

      {/* ▶ PLAY */}
      <button
        onClick={() => {
          if (ctx.currentSrc === song.url) {
            ctx.toggle();
          } else {
            ctx.play(song.url || "", {
              _id: song._id,
              name: song.name,
              title:song.name, // fallback if no title
            });
          }
        }}
        className={`
    px-6 py-2 text-white rounded-full transition
    ${
      ctx.currentSrc === song.url && ctx.isPlaying
        ? "bg-red-500 hover:bg-red-400"
        : "bg-green-500 hover:bg-green-400"
    }
  `}
      >
        {ctx.currentSrc === song.url && ctx.isPlaying ? "⏸ Pause" : "▶ Play"}
      </button>

      {/* ⏪ SEEK BACK
      <button
        onClick={() => ctx.seek(-10)}
        className="px-3 py-2 bg-gray-300 rounded"
      >
        ⏪ 10s
      </button>

      {/* ⏩ SEEK FORWARD */}
      {/* <button
        onClick={() => ctx.seek(10)}
        className="px-3 py-2 bg-gray-300 rounded"
      >
        ⏩ 10s
      </button> */}

      {/* ⏸ PAUSE */}
      {/* <button
        onClick={ctx.pause}
        className="px-4 py-2 bg-red-500 text-white rounded"
      >
        Pause
      </button> */}

      {/* STATUS */}
      {/* <span className="text-sm">
        {ctx.isPlaying ? "🎧 Playing..." : "⏸ Paused"}
      </span>  */}
    </div>
  );
}
