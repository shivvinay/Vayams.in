"use client";

//import { Playlist } from "@/model/playlist.model";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const UploadPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState("");
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [playlistImg, setPlaylistImg] = useState<File | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchplaylists = async () => {
      try {
        const res = await fetch("/api/playlist");
        const data = await res.json();
        setPlaylists(data.playlists || []);
        console.log("Fetched playlists:", data.playlists);
      } catch (err) {
        console.error("Error fetching playlists:", err);
      }
    };

    fetchplaylists();
  }, []);

  // ✅ MongoDB PART — UNCHANGED
  const mongoUploadFile = async (data: any) => {
    if (!file) return;

    try {
      setStatus("Uploading to MongoDB...");

      const bodyData = {
        ...data,
        playlistId:
          selectedPlaylist && selectedPlaylist !== "create_new"
            ? selectedPlaylist
            : null,

        newPlaylistName:
          selectedPlaylist === "create_new" && newPlaylistName.trim() !== ""
            ? newPlaylistName
            : null,

        playlistImg: null, // You can enhance this later to allow image uploads for playlists
      };

      console.log("Data being sent to MongoDB API:", bodyData);

      const res = await fetch("/api/craete-db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      if (!res.ok) {
        throw new Error("Failed to upload file to MongoDB");
      }

      setStatus("Upload to MongoDB successful ✅");

      setSelectedPlaylist("");
      setNewPlaylistName("");
    } catch (error) {
      console.error(error);
      setStatus("Error uploading file to MongoDB ❌");
    }
  };

  const uploadHandle = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB (MinIO requirement)
    const isSmallFile = file.size <= CHUNK_SIZE;

    try {
      setStatus("Uploading file...");

      // 🔹 SMALL FILE → OLD FLOW (UNCHANGED)
      if (isSmallFile) {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Upload failed");

        const data = await res.json();
        await mongoUploadFile(data);

        setStatus("Upload successful ✅");
        setFile(null);
        if (inputRef.current) inputRef.current.value = "";
        return;
      }

      // 🔹 BIG FILE → MULTIPART FLOW

      setStatus("Initializing upload...");

      // 1️⃣ INIT MULTIPART
      const initRes = await fetch("/api/upload/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
        }),
      });

      if (!initRes.ok) throw new Error("Init failed");

      const { uploadId, objectName } = await initRes.json();

      // 2️⃣ UPLOAD PARTS
      const totalParts = Math.ceil(file.size / CHUNK_SIZE);
      const uploadedParts: { ETag: string; PartNumber: number }[] = [];

      for (let partNumber = 1; partNumber <= totalParts; partNumber++) {
        const start = (partNumber - 1) * CHUNK_SIZE;
        const end = Math.min(file.size, start + CHUNK_SIZE);
        const chunk = file.slice(start, end);

        const formData = new FormData();
        formData.append("file", chunk);
        formData.append("uploadId", uploadId);
        formData.append("objectName", objectName);
        formData.append("partNumber", String(partNumber));

        setStatus(`Uploading part ${partNumber}/${totalParts}...`);

        const partRes = await fetch("/api/upload/part", {
          method: "POST",
          body: formData,
        });

        if (!partRes.ok) throw new Error(`Part ${partNumber} failed`);

        const { ETag } = await partRes.json();
        uploadedParts.push({
          ETag: ETag.replace(/"/g, ""),
          PartNumber: partNumber,
        });
      }

      // 3️⃣ COMPLETE MULTIPART
      setStatus("Finalizing upload...");

      const completeRes = await fetch("/api/upload/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uploadId,
          objectName,
          parts: uploadedParts,
        }),
      });

      if (!completeRes.ok) throw new Error("Complete failed");

      const finalData = await completeRes.json();

      // 4️⃣ SAVE METADATA TO MONGODB (UNCHANGED)
      await mongoUploadFile({
        name: file.name,
        objectName,
        mimeType: file.type,
        size: file.size,
        url: finalData.url,
        //playlistId: selectedPlaylist === "create_new" ? null : selectedPlaylist,
      });

      setStatus("Upload successful ✅");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      console.error(err);
      setStatus("Upload failed ❌");
    }
  };

  const logout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="p-4 text-black bg-white min-h-screen flex items-center justify-center">
      {/* <img
        src="/favicon.ico"
        alt="Vayams Logo"
        className="fixed top-3 left-3 w-16 h-16 z-50 rounded-2xl"
      /> */}

      <button
        onClick={logout}
        className="text-4xl absolute bottom-5 right-3 border-4 bg-amber-100 border-b-emerald-950 hover:bg-amber-200 rounded-b-lg"
      >
        logout
      </button>

      <button
        onClick={() => (window.location.href = "/files")}
        className="text-4xl absolute top-3 right-3 border-4 bg-amber-100 border-b-emerald-950 hover:bg-amber-200 rounded-b-lg animate-pulse"
      >
        CLOUD
      </button>

      <div className="flex flex-col gap-4 w-96">
        <h1 className="text-xl font-bold text-center top-44">UPLOAD PAGE</h1>

        <input
          ref={inputRef}
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="text-black"
        />

        <select
          value={selectedPlaylist || ""}
          onChange={(e) => setSelectedPlaylist(e.target.value)}
          className="border p-2"
        >
          <option value="">No Playlist</option>

          {playlists.map((playlist: any, index: number) => {
            const id = playlist._id || playlist.id || index;

            return (
              <option key={id} value={id}>
                {playlist.name}
              </option>
            );
          })}

          <option value="create_new">+ Create New Playlist</option>
        </select>

        {selectedPlaylist === "create_new" && (
          <input
            type="text"
            placeholder="Enter new playlist name"
            value={newPlaylistName}
            onChange={(e) => setNewPlaylistName(e.target.value)}
            className="border p-2"
        //   />) &&(
        //    <input
        //   //ref={inputRef}
        //   type="file"
        //   accept="image/*"
        //   onChange={(e) => setplaylist(e.target.files?.[0] || null)}
        //   className="text-black"
         />
        )}

        <button
          type="button"
          onClick={uploadHandle}
          className="bg-orange-600 rounded-3xl py-2"
        >
          Upload
        </button>

        <p>{status}</p>
      </div>
    </div>
  );
};

export default UploadPage;
