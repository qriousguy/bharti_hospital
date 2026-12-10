"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ExternalLink, Download, FileText, Globe, Filter, Calendar, User, Clock, ChevronRight, BookOpen } from "lucide-react";
import { blogCoverImage } from "@/lib/blog-cover";

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  specialty: string;
  tags: string[];
  linkType: string;
  externalUrl: string;
  pdfUrl: string;
  date: string;
}

export default function BlogsArchiveClient({ initialBlogs }: { initialBlogs: BlogItem[] }) {
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");

  const specialties = ["all", "Endocrinology", "Gynaecology & Obstetrics", "Metabolic Medicine", "Diabetes Care"];
  const formats = [
    { key: "all", label: "All Formats" },
    { key: "article", label: "Standard Articles" },
    { key: "external", label: "External Links" },
    { key: "pdf", label: "PDF Documents" },
  ];

  const filteredBlogs = initialBlogs.filter((blog) => {
    // Search query filter
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      blog.author.toLowerCase().includes(search.toLowerCase()) ||
      blog.specialty.toLowerCase().includes(search.toLowerCase()) ||
      blog.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    // Specialty filter
    const matchesSpecialty = selectedSpecialty === "all" || blog.specialty === selectedSpecialty;

    // Format filter
    const matchesFormat = selectedFormat === "all" || blog.linkType === selectedFormat;

    return matchesSearch && matchesSpecialty && matchesFormat;
  });

  const renderBlogLink = (blog: BlogItem) => {
    if (blog.linkType === "external" && blog.externalUrl) {
      return (
        <a
          href={blog.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-cyan-900 hover:bg-cyan-800 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
        >
          <span>Visit External Paper</span>
          <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
        </a>
      );
    }

    if (blog.linkType === "pdf" && blog.pdfUrl) {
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
        className="w-full py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-xs"
      >
        <span>Read Full Article</span>
        <ChevronRight className="w-4 h-4 text-cyan-300" />
      </Link>
    );
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls Card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative max-w-md w-full">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blogs by title, topic, author, or tag..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all font-medium"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing <span className="text-slate-900 font-bold">{filteredBlogs.length}</span> of {initialBlogs.length} articles
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs">
          {/* Specialty Filter */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Filter by Specialty:</span>
            <div className="flex flex-wrap gap-2">
              {specialties.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setSelectedSpecialty(spec)}
                  className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                    selectedSpecialty === spec
                      ? "bg-bharti-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {spec === "all" ? "All Specialties" : spec}
                </button>
              ))}
            </div>
          </div>

          {/* Format Filter */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Format:</span>
            <div className="flex flex-wrap gap-2">
              {formats.map((fmt) => (
                <button
                  key={fmt.key}
                  onClick={() => setSelectedFormat(fmt.key)}
                  className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                    selectedFormat === fmt.key
                      ? "bg-bharti-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Blogs Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 font-sans">No Clinical Articles Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No articles match your current search query or filter selection. Try clearing filters.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedSpecialty("all");
              setSelectedFormat("all");
            }}
            className="px-4 py-2 bg-bharti-900 text-white text-xs font-semibold rounded-xl hover:bg-bharti-800 transition-colors inline-block mt-2"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Cover Image Banner */}
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={blogCoverImage(blog.coverImage)}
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

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                    <User className="w-3.5 h-3.5 text-bharti-700" />
                    <span className="font-semibold text-slate-800">{blog.author}</span>
                    <span>•</span>
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{blog.date}</span>
                  </div>

                  <h3 className="text-base font-bold font-sans text-slate-900 group-hover:text-bharti-900 leading-snug line-clamp-2 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              {/* Tags & Action Link */}
              <div className="p-6 pt-0 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.map((t) => (
                    <span key={t} className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                      #{t}
                    </span>
                  ))}
                </div>

                {renderBlogLink(blog)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
