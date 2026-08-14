"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, BookOpen, Clock, User, ExternalLink, FileText, Download } from "lucide-react";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  specialty: string;
  tags: string[];
  linkType?: "article" | "external" | "pdf";
  externalUrl?: string;
  pdfUrl?: string;
  date: string;
}

interface BlogsSectionProps {
  authorFilter?: string | null;
}

export default function BlogsSection({ authorFilter }: BlogsSectionProps) {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    fetchBlogs();
  }, [authorFilter]);

  const fetchBlogs = async () => {
    try {
      const url = authorFilter ? `/api/blogs?author=${encodeURIComponent(authorFilter)}` : "/api/blogs";
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch {
      // Fallback
    }
  };

  const insights = blogs.slice(0, 3);
  const editorial = blogs.slice(3, 6);

  const renderBlogLink = (blog: Blog) => {
    const isExternal = blog.linkType === "external" && blog.externalUrl;
    const isPdf = blog.linkType === "pdf" && blog.pdfUrl;

    if (isExternal) {
      return (
        <a
          href={blog.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-cyan-900 text-white text-xs font-semibold rounded-lg hover:bg-cyan-800 transition-colors flex items-center justify-center gap-2"
        >
          <span>Visit External Article</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      );
    }

    if (isPdf) {
      return (
        <a
          href={blog.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-rose-900 text-white text-xs font-semibold rounded-lg hover:bg-rose-800 transition-colors flex items-center justify-center gap-2"
        >
          <span>View Attached PDF</span>
          <Download className="w-3.5 h-3.5" />
        </a>
      );
    }

    return (
      <Link
        href={`/blogs/${blog.slug}`}
        className="w-full py-2.5 bg-bharti-900 text-white text-xs font-semibold rounded-lg hover:bg-bharti-800 transition-colors block text-center"
      >
        Read Full Article
      </Link>
    );
  };

  return (
    <section id="blogs" className="py-20 bg-white border-b border-slate-200/80 space-y-20">
      {/* Latest Blogs & Insights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold font-serif text-bharti-950 tracking-tight">
              Latest Blogs & Insights
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Patient education, clinical guidance, external medical journals, and PDF research articles.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-bharti-900 hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-bharti-900 hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((blog) => (
            <div
              key={blog.id}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-bharti-900/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {blog.specialty}
                  </span>
                  {blog.linkType === "pdf" && (
                    <span className="absolute top-3 right-3 bg-rose-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      PDF Document
                    </span>
                  )}
                  {blog.linkType === "external" && (
                    <span className="absolute top-3 right-3 bg-cyan-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      External Link
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold font-serif text-slate-900 leading-snug line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.map((t) => (
                    <span key={t} className="text-[11px] font-medium text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                      #{t}
                    </span>
                  ))}
                </div>

                {renderBlogLink(blog)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold font-serif text-bharti-950 tracking-tight">
              Editorial Highlights
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Curated medical opinions, editorials, and modern care perspective.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-bharti-900 hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-bharti-900 hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {editorial.map((blog) => (
            <div
              key={`edit_${blog.id}`}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  {blog.linkType === "pdf" && (
                    <span className="absolute top-3 right-3 bg-rose-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      PDF Document
                    </span>
                  )}
                  {blog.linkType === "external" && (
                    <span className="absolute top-3 right-3 bg-cyan-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      External Link
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-2">
                  <span className="text-[11px] font-semibold text-slate-500 block">
                    {blog.date}
                  </span>
                  <h3 className="text-base font-bold font-serif text-slate-900 leading-snug line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                {renderBlogLink(blog)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
