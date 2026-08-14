"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-950 p-8 rounded-2xl border border-slate-800 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">System Error</h2>
          <p className="text-xs text-slate-400">
            A critical system error occurred. Click below to re-initialize.
          </p>
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl"
          >
            Re-initialize App
          </button>
        </div>
      </body>
    </html>
  );
}
