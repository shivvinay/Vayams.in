import { create } from "zustand";

type Song = {
  _id: string;
  name: string;
  url: string;
};

type PlayerState = {
  currentSong: Song | null;
  isPlaying: boolean;
  setSong: (song: Song) => void;
  togglePlay: () => void;
};

export const usePlayerStore = create<PlayerState>((set) => ({
  currentSong: null,
  isPlaying: false,

  setSong: (song) =>
    set({
      currentSong: song,
      isPlaying: true,
    }),

  togglePlay: () =>
    set((state) => ({
      isPlaying: !state.isPlaying,
    })),
}));    