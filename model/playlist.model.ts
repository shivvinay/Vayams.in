import { image } from "framer-motion/client";
import mongoose from "mongoose";
    
    const playlistSchema = new mongoose.Schema(
      {
        name: {
          type: String,
          required: true,
        },
        playlistId: {
          type: String,
          default: null,
        },
        playlistImg: {
          type: String,
          default: null,
        },
         
      },
      {
        timestamps: true, // ✅ adds createdAt & updatedAt automatically
      }
    );
    
    export const Playlist =
      mongoose.models.Playlist || mongoose.model("Playlist", playlistSchema);
    