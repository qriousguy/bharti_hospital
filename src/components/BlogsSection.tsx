"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, Download, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  specialty: string;
  tags: string[];
  linkType?: string;
  externalUrl?: string;
  pdfUrl?: string;
  date: string;
}

interface BlogsSectionProps {
  insights?: Blog[];
  editorial?: Blog[];
  authorFilter?: string | null;
}

export default function BlogsSection({ insights: initialInsights, editorial: initialEditorial, authorFilter }: BlogsSectionProps) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setBlogs(json.data);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  const displayBlogs = blogs.length > 0 ? blogs : (initialInsights || []);

  const filteredBlogs = authorFilter
    ? displayBlogs.filter((b) => b.author.toLowerCase().includes(authorFilter.toLowerCase()))
    : displayBlogs;

  const insights = filteredBlogs.slice(0, 3);
  const editorial = filteredBlogs.slice(3, 6);

  const renderBlogLink = (blog: Blog) => {
    const isExternal = blog.linkType === "external" && blog.externalUrl;
    const isPdf = blog.linkType === "pdf" && blog.pdfUrl;

    if (isExternal) {
      return (
        <a
          href={blog.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-cyan-900 hover:bg-cyan-800 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
        >
          <span>Visit External Article</span>
          <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
        </a>
      );
    }

    if (isPdf) {
      return (
        <a
          href={blog.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-rose-800 hover:bg-rose-900 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
        >
          <span>View Attached PDF</span>
          <Download className="w-3.5 h-3.5 text-rose-200" />
        </a>
      );
    }

    return (
      <Link
        href={`/blogs/${blog.slug}`}
        className="w-full py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-semibold rounded-xl transition-colors block text-center shadow-xs"
      >
        Read Full Article
      </Link>
    );
  };

  return (
    <section id="blogs" className="py-20 bg-white border-b border-slate-200 space-y-20 font-sans">
      {/* Latest Blogs & Insights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-bharti-50 text-bharti-900 border border-bharti-200 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5 text-bharti-700" />
              <span>Knowledge Portal & Research</span>
            </div>
            <h2 className="text-3xl font-extrabold font-sans text-bharti-950 tracking-tight">
              {authorFilter ? `Articles by ${authorFilter}` : "Latest Blogs & Insights"}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Patient education, clinical guidance, external medical journals, and PDF research articles.
            </p>
          </div>

          <Link
            href="/blogs"
            className="px-5 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-2 shrink-0 self-start sm:self-auto"
          >
            <span>View All Clinical Blogs</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </Link>
        </div>

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((blog) => (
            <div
              key={blog.id}
              className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden border-b border-slate-200">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-bharti-950/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg backdrop-blur-sm shadow-xs">
                    {blog.specialty}
                  </span>
                  {blog.linkType === "pdf" && (
                    <span className="absolute top-3 right-3 bg-rose-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      <span>PDF Document</span>
                    </span>
                  )}
                  {blog.linkType === "external" && (
                    <span className="absolute top-3 right-3 bg-cyan-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      <span>External Link</span>
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-base font-bold font-sans text-slate-900 group-hover:text-bharti-900 leading-snug line-clamp-2 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {Array.isArray(blog.tags) &&
                    blog.tags.map((t) => (
                      <span key={t} className="text-[11px] font-medium text-slate-600 bg-white px-2 py-0.5 rounded-md border border-slate-200">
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
      {editorial.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold font-sans text-bharti-950 tracking-tight">
                Editorial Highlights
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Curated medical opinions, editorials, and modern care perspectives.
              </p>
            </div>

            <Link
              href="/blogs"
              className="text-xs font-bold text-bharti-700 hover:text-bharti-900 flex items-center gap-1 hover:underline"
            >
              <span>Browse Full Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {editorial.map((blog) => (
              <div
                key={`edit_${blog.id}`}
                className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden border-b border-slate-200">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {blog.linkType === "pdf" && (
                      <span className="absolute top-3 right-3 bg-rose-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        <span>PDF Document</span>
                      </span>
                    )}
                    {blog.linkType === "external" && (
                      <span className="absolute top-3 right-3 bg-cyan-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        <span>External Link</span>
                      </span>
                    )}
                  </div>

                  <div className="p-6 space-y-2">
                    <span className="text-[11px] font-semibold text-slate-500 block">
                      {blog.date}
                    </span>
                    <h3 className="text-base font-bold font-sans text-slate-900 group-hover:text-bharti-900 leading-snug line-clamp-2 transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 font-normal">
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
      )}
    </section>
  );
}
