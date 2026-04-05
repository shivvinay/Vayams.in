"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Music, Home, Compass, Library, History, X } from "lucide-react";

export default function Sidebar({
  isOpen,
  closeSidebar,
}: {
  isOpen: boolean;
  closeSidebar: () => void;
}) {
  const pathname = usePathname();

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  };

  const links = [
    { href: "/home", icon: <Home size={20} />, label: "Home" },
    { href: "/explore", icon: <Compass size={20} />, label: "Explore" },
    { href: "/library", icon: <Library size={20} />, label: "Library" },
    { href: "/history", icon: <History size={20} />, label: "History" },
    { href: "/creators", icon: <>⬆</>, label: "Creators" },
  ];

  return (
    <>
      {/* Overlay (Mobile) */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeSidebar}
        aria-hidden
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64
        bg-white/70 backdrop-blur-xl border-r border-white/40
        shadow-2xl z-50
        transform transition-all duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        {/* Mobile Close Button */}
        <div className="p-4 md:hidden flex justify-end">
          <button
            onClick={closeSidebar}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Logo / Brand */}
        <div className="px-6 py-4 flex items-center gap-3 text-xl font-extrabold text-gray-800">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 shadow-md">
            <Music className="text-white" size={22} />
          </div>
          <span className="tracking-wide">वयम् राग</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col px-4 mt-6 space-y-2">

          {links.map(({ href, icon, label }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                onClick={handleLinkClick}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl
                transition-all duration-200 group
                ${
                  isActive
                    ? "bg-gradient-to-r from-orange-400 to-amber-400 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-200/60 hover:scale-[1.02]"
                }`}
              >
                <div
                  className={`transition ${
                    isActive
                      ? "text-white"
                      : "text-gray-600 group-hover:text-orange-500"
                  }`}
                >
                  {icon}
                </div>

                <span className="font-medium tracking-wide">
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section (Optional UI feel) */}
        <div className="absolute bottom-6 left-0 w-full px-6">
          <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-xl p-4 text-sm text-gray-700 shadow-inner">
            🎧 Enjoy your music
          </div>
        </div>
      </aside>
    </>
  );
}