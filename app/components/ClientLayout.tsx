// app/components/ClientLayout.tsx  (CLIENT)
"use client";
import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <SessionProvider>
      <div className="min-h-screen flex">
        {/* Sidebar (fixed on md+, slide-in on mobile) */}
        <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} />

        {/* Main area */}
        <div className="flex-1 min-h-screen flex flex-col">
          {/* Header receives toggle function */}
          <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

          {/* Content wrapper: on md+ we leave space for sidebar (w-64) */}
          <main className="mt-20 md:ml-64 p-6 bg-gradient-to-br from-[#05010a] via-[#11001f] to-[#240046] flex-1 overflow-y-auto">
            {/* Constrain content and center on wide screens */}
            <div className="max-w-7xl mx-auto w-full">{children}</div>
          </main>
        </div>
        <Footer   />
      </div>
    </SessionProvider>
  );
}
