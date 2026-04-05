"use client";

import React from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";
import HomePage from "../home/page";

export default function AuthComponent() {
  const { data: session } = useSession();

  // 🔹 Logged-in UI
  if (session) {
    return (
      <motion.div
        className="p-10 flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-800 text-white"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <HomePage />
        <motion.div
          className="mt-10 text-center"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xl font-semibold mb-4">
            Welcome, <span className="text-amber-400">{session.user?.name || session.user?.email}</span> 🎶
          </p>
          <motion.button
            onClick={() => signOut()}
            className="mt-3 px-6 py-3 bg-red-600 rounded-xl hover:bg-red-500 transition-all shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign Out
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  // 🔹 Logged-out UI
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black via-indigo-950 to-purple-950 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="text-4xl font-extrabold mb-8 text-center"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Welcome to <span className="text-amber-400">ॐ Music World</span> 🎧
      </motion.h1>

      <motion.button
        onClick={() => signIn("github", { redirect: false })}
        className="px-8 py-4 bg-amber-600 rounded-2xl text-lg font-bold shadow-lg hover:bg-amber-500 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Sign in with GitHub
      </motion.button>
    </motion.div>
  );
}
