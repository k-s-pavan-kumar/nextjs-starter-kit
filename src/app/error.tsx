"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <h2 className="text-2xl font-semibold mb-2 text-foreground">Something went wrong!</h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        We encountered an unexpected error. Please try again.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition"
      >
        Try Again
      </button>
    </main>
  );
}
