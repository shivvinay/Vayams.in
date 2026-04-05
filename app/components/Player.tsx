"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

interface PlayerProps {
  src: string;
  song?: {
    _id: string;
    title: string;
    artist: string;
    coverImage?: string;
  };
}

const Player: React.FC<PlayerProps> = ({ src, song }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // ▶️ Toggle Play
  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    document.querySelectorAll("audio").forEach((a) => {
      if (a !== audio) (a as HTMLAudioElement).pause();
    });

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        await audio.play();
      }
      setIsPlaying(!isPlaying);
    } catch (err) {
      console.error(err);
    }
  };

  // 🎯 Seek
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
  };

  // 🔄 Progress
  const handleProgress = () => {
    const audio = audioRef.current;
    if (!audio) return;

    setCurrentTime(audio.currentTime);
    setDuration(audio.duration || 0);
    setProgress((audio.currentTime / audio.duration) * 100 || 0);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.addEventListener("timeupdate", handleProgress);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleProgress);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const formatTime = (sec: number) => {
    if (!sec) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="
      w-full max-w-xl mx-auto
      bg-gray-900/90 backdrop-blur-xl
      border border-gray-700
      rounded-xl
      p-3 sm:p-4
      shadow-lg
    ">

      <audio ref={audioRef} src={src} preload="metadata" />

      {/* TOP ROW */}
      <div className="flex items-center gap-3">

        {/* Cover */}
        <img
          src={song?.coverImage || "/music.png"}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover"
        />

        {/* Song Info */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <p className="text-sm sm:text-base font-semibold text-white truncate">
            {song?.title || "Unknown Title"}
          </p>
          <p className="text-xs sm:text-sm text-gray-400 truncate">
            {song?.artist || "Unknown Artist"}
          </p>
        </div>

        {/* Play Button */}
        <button
          onClick={togglePlay}
          className="
            flex items-center justify-center
            w-10 h-10 sm:w-12 sm:h-12
            rounded-full
            bg-orange-500
            hover:bg-orange-400
            active:scale-90
            transition
          "
        >
          {isPlaying ? (
            <Pause size={18} className="text-white" />
          ) : (
            <Play size={18} className="text-white ml-0.5" />
          )}
        </button>
      </div>

      {/* TIME + PROGRESS */}
      <div className="mt-3 flex flex-col gap-1">

        {/* Progress */}
        <div
          onClick={handleSeek}
          className="w-full h-1.5 bg-gray-700 rounded-full cursor-pointer"
        >
          <div
            className="h-1.5 bg-orange-500 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Time */}
        <div className="flex justify-between text-[10px] sm:text-xs text-gray-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default Player;