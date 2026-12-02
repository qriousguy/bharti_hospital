import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogsArchiveClient from "@/components/BlogsArchiveClient";
import { BookOpen, Stethoscope, Sparkles } from "lucide-react";

export const metadata = {
  title: "Clinical Blogs & Research Insights — Bharti Hospital",
  description:
    "Explore all clinical blog posts, gestational diabetes care guides, endocrinology research papers, and patient education published by Dr. Sanjay Kalra and Dr. Bharti Kalra.",
};

export default async function BlogsArchivePage() {
  const allBlogs = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  const formattedBlogs = allBlogs.map((b) => ({
    id: b.id,
    title: b.title,
    slug: b.slug,
    excerpt: b.excerpt,
    coverImage: b.coverImage || "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600",
    author: b.author,
    specialty: b.specialty,
    tags: b.tags ? b.tags.split(",").map((t) => t.trim()) : [],
    linkType: b.linkType || "article",
    externalUrl: b.externalUrl || "",
    pdfUrl: b.pdfUrl || "",
    date: b.date,
  }));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-bharti-500 selection:text-white">
      <Header />

      <main className="flex-1 pb-24">
        {/* Top Hero Banner */}
        <div className="bg-white border-b border-slate-200 py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-bharti-50 text-bharti-900 border border-bharti-200 rounded-full text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-bharti-700" />
              <span>Knowledge Portal & Patient Education</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-sans text-bharti-950 tracking-tight">
              Clinical Blogs & Insights
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
              Explore our full collection of clinical articles, gestational diabetes care guides, external journal links, and downloadable PDF research papers.
            </p>
          </div>
        </div>

        {/* Client-Side Interactive Filter & Grid Component */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <BlogsArchiveClient initialBlogs={formattedBlogs} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
