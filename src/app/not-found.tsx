"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold mb-4 text-foreground"
      >
        404
      </motion.h1>
      <p className="text-lg text-muted-foreground mb-8">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition"
      >
        Go Home
      </Link>
    </main>
  );
}
