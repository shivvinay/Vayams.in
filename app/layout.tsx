// app/layout.tsx  (SERVER)
import "./globals.css";
import ClientLayout from "./components/ClientLayout";
import { AudioProvider } from "@/context/AudioContext";
import GlobalPlayer from "./components/Footer";

export const metadata = {
  title: "वयम् राग",
  description: "Music, Stories & Podcasts platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-black pb-16 transition-all transition-colors duration-500">
        {/* ClientLayout contains SessionProvider, Header, Sidebar and the main area */}
        <AudioProvider>
        <ClientLayout>{children}
          <GlobalPlayer />
        </ClientLayout>
        </AudioProvider>
      </body>
    </html>
  );
}
