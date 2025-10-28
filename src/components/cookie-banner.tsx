"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Show banner only if user hasn't made a choice
  useEffect(() => {
    setMounted(true);
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  // Save consent and hide banner
  const handleConsent = (choice: "accepted" | "rejected") => {
    localStorage.setItem("cookie_consent", choice);
    setVisible(false);
  };

  if (!mounted || !visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-white/95 dark:bg-neutral-900/95 border-t border-neutral-200 dark:border-neutral-800 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-neutral-700 dark:text-neutral-300">
        {/* Message */}
        <p className="text-center sm:text-left leading-snug">
          We use cookies to enhance your experience. Learn more in our{" "}
          <a
            href="/cookie-policy"
            className="underline font-medium text-blue-600 dark:text-blue-400 hover:opacity-80"
          >
            Cookie Policy
          </a>
          .
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleConsent("rejected")}
            className="px-3 py-1.5 rounded-md text-sm font-medium border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            Reject
          </button>

          <button
            onClick={() => handleConsent("accepted")}
            className="px-4 py-1.5 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
