"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Menu, Music, LogIn, LogOut } from "lucide-react";
import { useSearchStore } from "../store/useSearchStore";

export default function Header({ toggleSidebar }: any) {
  const { status } = useSession();
  const { query, setQuery } = useSearchStore(); // ✅ FIXED

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50
      h-16 sm:h-20
      px-3 sm:px-6 md:px-10
      flex items-center justify-between
      bg-white/70 backdrop-blur-xl border-b border-white/40
      shadow-md"
    >
      {/* LEFT */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-200 transition"
          onClick={toggleSidebar}
        >
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-extrabold text-gray-800">
          <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 shadow">
            <img src="/logo.png" className="text-white h-12 w-auto"  />
          </div>
          <span className="hidden sm:inline tracking-wide">
            {/* //ॐ नमः शिवाय */}
            वयम् राग
          </span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="flex-1 flex justify-center px-2 sm:px-4">
        <div className="w-full max-w-xs sm:max-w-md md:max-w-xl relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)} // ✅ ONLY THIS
            placeholder="Search songs or playlists..."
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3
            rounded-full
            bg-white/80 backdrop-blur-md
            border border-gray-300
            text-gray-800 text-sm sm:text-base
            placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-orange-400
            shadow-sm transition"
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-4">
        {status === "authenticated" ? (
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-lg
            text-gray-700 hover:bg-red-100 hover:text-red-600
            transition text-sm"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        ) : (
          <button
            onClick={() => signIn("github")}
            className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-lg
            text-gray-700 hover:bg-green-100 hover:text-green-600
            transition text-sm"
          >
            <LogIn size={18} />
            <span className="hidden sm:inline">Login</span>
          </button>
        )}
      </div>
    </header>
  );
}