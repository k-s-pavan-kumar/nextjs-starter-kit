// "use client"

// import { useTheme } from "next-themes"
// import { useEffect, useState } from "react"

// export default function ThemeToggle() {
//   const { theme, setTheme, systemTheme } = useTheme()
//   const [mounted, setMounted] = useState(false)

//   useEffect(() => setMounted(true), [])

//   if (!mounted) return null

//   const currentTheme = theme === "system" ? systemTheme : theme

//   return (
//     <button
//       onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
//       aria-label="Toggle theme"
//       className="p-2 rounded-full border border-border hover:bg-muted transition"
//     >
//       {currentTheme === "dark" ? (
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 24 24"
//           fill="currentColor"
//           className="w-5 h-5 text-yellow-400"
//         >
//           <path d="M21.64 13a9 9 0 01-9.19-9.19 1 1 0 00-1.64-.77A10 10 0 1022.41 14.6a1 1 0 00-.77-1.64z" />
//         </svg>
//       ) : (
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 24 24"
//           fill="currentColor"
//           className="w-5 h-5 text-blue-600"
//         >
//           <path d="M12 3a1 1 0 011 1v1a1 1 0 01-2 0V4a1 1 0 011-1zm5.66 2.34a1 1 0 011.41 1.41L18.41 8a1 1 0 01-1.41-1.41zM21 11a1 1 0 010 2h-1a1 1 0 010-2h1zm-9 7a1 1 0 011 1v1a1 1 0 01-2 0v-1a1 1 0 011-1zm-7.07-2.93a1 1 0 011.41 0L8 17.59a1 1 0 01-1.41 1.41L4.93 16.41a1 1 0 010-1.41zM3 11a1 1 0 010 2H2a1 1 0 010-2h1zm2.34-5.66A1 1 0 016.75 8L5.34 6.59a1 1 0 011.41-1.41z" />
//         </svg>
//       )}
//     </button>
//   )
// }

"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const themes = [
  { key: "system", icon: "💻", label: "System" },
  { key: "light", icon: "☀️", label: "Light" },
  { key: "dark", icon: "🌙", label: "Dark" },
];

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <div className="flex items-center gap-2 px-2 py-1 bg-muted rounded-full">
      {themes.map((t) => {
        const active = theme === t.key;
        return (
          <motion.button
            key={t.key}
            onClick={() => setTheme(t.key)}
            whileTap={{ scale: 0.9 }}
            aria-label={`Set ${t.label} theme`}
            className={`p-2 rounded-full transition ${
              active ? "bg-background shadow text-primary" : "text-muted-foreground"
            }`}
          >
            <span className="text-lg">{t.icon}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
