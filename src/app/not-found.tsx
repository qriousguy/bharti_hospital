"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-950 p-8 rounded-2xl border border-slate-800 text-center space-y-4">
        <span className="text-4xl font-extrabold text-bharti-500 block">404</span>
        <h2 className="text-2xl font-bold font-serif text-white">Page Not Found</h2>
        <p className="text-xs text-slate-400">
          The page or resource you are looking for could not be found.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="px-5 py-2.5 bg-bharti-600 hover:bg-bharti-500 text-xs font-semibold rounded-xl text-white shadow-md"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
