"use client";

import { createContext, ReactNode, useRef, useState, useEffect } from "react";

type AudioContextType = {
  isPlaying: boolean;
  currentSrc: string | null;
  currentSong: { _id: string; name: string } | null; // ✅ ADD THIS
  currentTime: number;
  duration: number;
  progress: number;
  play: (
    src: string,
    song?: { _id: string; name: string; title: string },
  ) => void;
  pause: () => void;
  toggle: () => void;
  seek: (seconds: number) => void;
  seekTo: (percent: number) => void;
};

export const AudioContext = createContext<AudioContextType | undefined>(
  undefined,
);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentSong, setCurrentSong] = useState<{
    _id: string;
    name: string;
  } | null>(null);

  // ▶ PLAY + 🔥 HISTORY + 👁 VIEWS
  const play = async (
  src: string,
  song?: { _id: string; name: string; title: string }
) => {
  const audio = audioRef.current;
  if (!audio || !src) return;

  // ✅ SET SOURCE + SONG (IMPORTANT FIX)
  if (audio.src !== src) {
    audio.src = src;
    audio.load();

    setCurrentSrc(src);

    if (song) {
      setCurrentSong({
        _id: song._id,
        name: song.name,
      });
    }
  }

  try {
    await audio.play();
    setIsPlaying(true);

    // =========================
    // 🔥 HISTORY (3 days)
    // =========================
    const storedHistory = JSON.parse(
      localStorage.getItem("history") || "[]"
    );

    const threeDaysAgo =
      Date.now() - 3 * 24 * 60 * 60 * 1000;

    const filteredHistory = storedHistory.filter(
      (item: any) => item.timestamp > threeDaysAgo
    );

    const exists = filteredHistory.some(
      (item: any) => item.url === src
    );

    if (!exists && song) {
      filteredHistory.unshift({
        _id: song._id,
        url: src,
        name: song.name,
        timestamp: Date.now(),
      });
    }

    localStorage.setItem(
      "history",
      JSON.stringify(filteredHistory)
    );

    // =========================
    // 👁 VIEWS COUNT
    // =========================
    const views = JSON.parse(
      localStorage.getItem("views") || "{}"
    );

    views[src] = (views[src] || 0) + 1;

    localStorage.setItem("views", JSON.stringify(views));

  } catch (err) {
    console.error("Playback error:", err);
  }
};

  // ⏸ PAUSE
  const pause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  // 🔁 TOGGLE
  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  // ⏪⏩ SEEK
  const seek = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(
      0,
      audioRef.current.currentTime + seconds,
    );
  };

  // 🎯 SEEK BY CLICK
  const seekTo = (percent: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = percent * audioRef.current.duration;
  };

  // 🔄 PROGRESS TRACK
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const update = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
      setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
    };

    audio.addEventListener("timeupdate", update);

    return () => {
      audio.removeEventListener("timeupdate", update);
    };
  }, []);

  return (
   <AudioContext.Provider
  value={{
    isPlaying,
    currentSrc,
    currentSong, // ✅ ADD THIS
    currentTime,
    duration,
    progress,
    play,
    pause,
    toggle,
    seek,
    seekTo,
  }}
>
      {children}
      <audio ref={audioRef} className="hidden" />
    </AudioContext.Provider>
  );
}
