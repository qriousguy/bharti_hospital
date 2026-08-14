"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log non-sensitive error to console
    console.error("Application runtime error:", error.message);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-950 p-8 rounded-2xl border border-slate-800 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-white">Something went wrong</h2>
        <p className="text-xs text-slate-400">
          An unexpected runtime error occurred. Please try refreshing or return to homepage.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-bharti-600 hover:bg-bharti-500 text-xs font-semibold rounded-xl text-white shadow-md"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-xl text-slate-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
