"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export default function Home() {
  const { theme } = useTheme();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-extrabold"
      >
        <span className="text-pink-600">Next.js</span>{" "}
        <span className={theme === "dark" ? "text-white" : "text-gray-900"}>Starter Kit</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-4 text-gray-600 dark:text-gray-400 max-w-xl"
      >
        A production-ready Next.js starter template packed with TypeScript, Tailwind CSS, ESLint,
        Prettier, Docker, and theme support.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-8 flex items-center gap-4"
      >
        <Link
          href="/docs"
          className="px-5 py-2.5 rounded-md border-2 border-pink-600 text-pink-600 font-medium hover:bg-pink-600 hover:text-white dark:border-pink-500 dark:text-pink-500 dark:hover:bg-pink-500 dark:hover:text-white transition-all"
        >
          Get Started
        </Link>
        <a
          href="https://github.com/k-s-pavan-kumar/nextjs-starter-kit"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-md border-2 border-gray-800 text-gray-800 font-medium hover:bg-gray-800 hover:text-white dark:border-gray-300 dark:text-gray-300 dark:hover:bg-gray-300 dark:hover:text-gray-900 transition-all"
        >
          GitHub
        </a>
      </motion.div>
    </main>
  );
}
