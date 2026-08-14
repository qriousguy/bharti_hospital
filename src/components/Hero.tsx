"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Video, Sparkles, Award } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-gradient-to-br from-bharti-950 via-bharti-900 to-slate-900 text-white overflow-hidden">
      {/* Subtle medical backdrop image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1920')",
        }}
      />

      {/* Decorative gradient glow blobs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-bharti-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-cyan-300 text-xs font-medium tracking-wide">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>Pioneers in Evidence-Based Medicine</span>
          </div>

          {/* Heading matching PDF exact wording */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight leading-[1.15] text-white">
            Advancing Endocrinology & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-100">
              Women’s Health
            </span>{" "}
            Through Research and Care
          </h1>

          {/* Subtitle matching PDF exact text */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light max-w-2xl">
            Established by <strong className="text-white font-semibold">Dr. Sanjay Kalra</strong>, a leading Endocrinologist, and <strong className="text-white font-semibold">Dr. Bharti Kalra</strong>, a distinguished Gynaecologist and Obstetrician—pioneers in evidence-based medicine and advocates for patient education.
          </p>

          {/* Action Buttons matching PDF */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="#research"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-bharti-900 border border-cyan-500/40 text-white font-semibold text-sm hover:bg-bharti-800 hover:border-cyan-400 transition-all shadow-lg hover:shadow-cyan-900/30"
            >
              <span>Explore Our Research</span>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </Link>

            <Link
              href="#talks"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/15 border border-white/20 text-white font-semibold text-sm hover:bg-white/25 backdrop-blur-md transition-all shadow-md"
            >
              <Video className="w-4 h-4 text-cyan-300" />
              <span>Watch Latest Talks</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
