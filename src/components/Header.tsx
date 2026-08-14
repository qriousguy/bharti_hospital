"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Stethoscope, Video, BookOpen, Menu, X, ArrowRight } from "lucide-react";

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState("");

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (headerQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(headerQuery.trim())}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo matching PDF design */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-bharti-900 flex items-center justify-center text-white shadow-md group-hover:bg-bharti-800 transition-colors">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-bharti-950 font-serif block">
              Bharti Hospital
            </span>
            <span className="text-[11px] text-slate-500 font-sans tracking-wide uppercase font-medium">
              Research & Care Centre
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-700">
          <Link href="/#research" className="hover:text-bharti-700 transition-colors">
            Research
          </Link>
          <Link href="/#founders" className="hover:text-bharti-700 transition-colors">
            About Founders
          </Link>
          <Link href="/#talks" className="hover:text-bharti-700 transition-colors flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-cyan-600" />
            Talks & CME
          </Link>
          <Link href="/#blogs" className="hover:text-bharti-700 transition-colors flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-bharti-600" />
            Blogs & Insights
          </Link>
        </nav>

        {/* Header Inline Search Bar */}
        <form onSubmit={handleHeaderSearch} className="hidden sm:flex items-center relative max-w-xs w-full">
          <input
            type="text"
            value={headerQuery}
            onChange={(e) => setHeaderQuery(e.target.value)}
            placeholder="Search articles, research, tags..."
            className="w-full pl-9 pr-8 py-2 bg-slate-100/80 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all shadow-xs"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
          <button
            type="submit"
            className="absolute right-2 p-1 text-slate-400 hover:text-bharti-700 rounded-md transition-colors"
            title="Execute search"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/search"
            className="p-2 text-bharti-900 bg-bharti-50 rounded-lg"
            title="Open Search"
          >
            <Search className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-bharti-900"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
          <form onSubmit={handleHeaderSearch} className="relative w-full pb-2">
            <input
              type="text"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
              placeholder="Search medical topics..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-900"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          </form>

          <Link
            href="/#research"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-md text-xs"
          >
            Research Highlights
          </Link>
          <Link
            href="/#founders"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-md text-xs"
          >
            About Founders
          </Link>
          <Link
            href="/#talks"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-md text-xs"
          >
            Talks & CME Videos
          </Link>
          <Link
            href="/#blogs"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-md text-xs"
          >
            Blogs & Insights
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-md text-xs"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
