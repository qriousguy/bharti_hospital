"use client";

import React from "react";
import Link from "next/link";
import { Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bharti-950 text-white py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-300">
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <span className="text-slate-600">|</span>
          <Link href="#" className="hover:text-white transition-colors">
            Terms & Condition
          </Link>
        </div>

        <div className="flex items-center gap-5 text-slate-300">
          <a href="#" className="hover:text-cyan-400 transition-colors p-1" aria-label="LinkedIn">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors p-1" aria-label="Twitter X">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors p-1" aria-label="Facebook">
            <Facebook className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
