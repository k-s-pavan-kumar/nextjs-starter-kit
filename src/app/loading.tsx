"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-8 h-8 border-4 border-muted border-t-primary rounded-full"
      />
      <p className="text-sm text-muted-foreground mt-4">Loading...</p>
    </main>
  );
}
