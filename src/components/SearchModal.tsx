"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Search, X, Tag as TagIcon, Video, BookOpen, FileText } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchIndex {
  blogs: any[];
  videos: any[];
  research: any[];
  tags: { id: string; name: string; type: string; color: string }[];
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);

  const [indexData, setIndexData] = useState<SearchIndex | null>(null);

  const defaultTagsList = [
    "Gestational Diabetes",
    "PCOS",
    "Hormone Health",
    "Insulin Resistance",
    "Thyroid",
    "Adolescent Health",
    "CME & Research",
    "Lifestyle",
  ];

  const defaultSpecialtiesList = [
    "Endocrinology",
    "Gynaecology & Obstetrics",
    "Metabolic Medicine",
    "Diabetes Care",
  ];

  useEffect(() => {
    if (!isOpen || indexData) return;
    fetch("/search-index.json")
      .then((res) => res.json())
      .then((data: SearchIndex) => setIndexData(data))
      .catch(() => {
        // Graceful error handling
      });
  }, [isOpen, indexData]);

  const tagsList = useMemo(() => {
    if (!indexData?.tags?.length) return defaultTagsList;
    const fromIndex = indexData.tags
      .filter((t: any) => (t.category || t.type) === "tag")
      .map((t: any) => t.name);
    return fromIndex.length > 0 ? fromIndex : defaultTagsList;
  }, [indexData]);

  const specialtiesList = useMemo(() => {
    if (!indexData?.tags?.length) return defaultSpecialtiesList;
    const fromIndex = indexData.tags
      .filter((t: any) => (t.category || t.type) === "specialty")
      .map((t: any) => t.name);
    return fromIndex.length > 0 ? fromIndex : defaultSpecialtiesList;
  }, [indexData]);

  const { blogs, videos, research } = useMemo(() => {
    if (!indexData) return { blogs: [], videos: [], research: [] };
    const q = query.trim().toLowerCase();
    const tagLower = selectedTag?.toLowerCase() || "";
    const specLower = selectedSpecialty?.toLowerCase() || "";

    const matchesCommon = (item: any, fields: string[]) => {
      const itemTags: string[] = Array.isArray(item.tags) ? item.tags : [];
      if (specLower && String(item.specialty || "").toLowerCase() !== specLower) return false;
      if (tagLower && !itemTags.some((t) => t.toLowerCase().includes(tagLower))) return false;
      if (q) {
        const hay = [...fields, ...itemTags].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    };

    return {
      blogs: (indexData.blogs || []).filter((b) =>
        matchesCommon(b, [b.title, b.excerpt, b.content, b.author, b.specialty])
      ),
      videos: (indexData.videos || []).filter((v) =>
        matchesCommon(v, [v.title, v.speaker, v.specialty])
      ),
      research: (indexData.research || []).filter((r) =>
        matchesCommon(r, [r.title, r.journal, r.year, r.summary, r.authors, r.specialty])
      ),
    };
  }, [indexData, query, selectedTag, selectedSpecialty]);

  const clearFilters = () => {
    setQuery("");
    setSelectedTag(null);
    setSelectedSpecialty(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-start justify-center pt-12 sm:pt-20 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 relative">
        {/* Header & Close */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <TagIcon className="w-5 h-5 text-bharti-700" />
            <h2 className="text-xl font-bold font-serif text-slate-900">
              Search Content by Tags & Specialties
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type any tag, doctor name, or keyword (e.g. PCOS, Dr. Bharti, Gestational)..."
            className="w-full pl-11 pr-4 py-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bharti-600 focus:bg-white transition-all shadow-inner"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-3.5 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Specialties Filter Pills */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Filter by Specialty
          </span>
          <div className="flex flex-wrap gap-2">
            {specialtiesList.map((spec) => (
              <button
                key={spec}
                onClick={() =>
                  setSelectedSpecialty(selectedSpecialty === spec ? null : spec)
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedSpecialty === spec
                    ? "bg-bharti-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {/* Tags Filter Pills */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Filter by Popular Tags
          </span>
          <div className="flex flex-wrap gap-2">
            {tagsList.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedTag === tag
                    ? "bg-cyan-600 text-white shadow-sm"
                    : "bg-cyan-50 text-cyan-800 border border-cyan-100 hover:bg-cyan-100"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {(query || selectedTag || selectedSpecialty) && (
          <div className="flex items-center justify-between pt-2 text-xs">
            <span className="text-slate-500">
              Active filters: {selectedTag && `#${selectedTag}`} {selectedSpecialty && `[${selectedSpecialty}]`} {query && `"${query}"`}
            </span>
            <button
              onClick={clearFilters}
              className="text-bharti-700 font-semibold hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* Results Sections */}
        <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
          {/* Video Posts Results */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-bharti-900 border-b border-slate-100 pb-2">
              <Video className="w-4 h-4 text-cyan-600" />
              <span>Video Posts ({videos.length})</span>
            </div>

            {videos.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No video posts match the selected tags.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3 hover:bg-white transition-colors"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-16 h-12 object-cover rounded-lg bg-slate-200"
                    />
                    <div className="overflow-hidden">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {vid.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">{vid.speaker}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Blogs Results */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-bharti-900 border-b border-slate-100 pb-2">
              <BookOpen className="w-4 h-4 text-bharti-600" />
              <span>Blog Posts & Articles ({blogs.length})</span>
            </div>

            {blogs.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No blog articles match the selected tags.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 hover:bg-white transition-colors space-y-1"
                  >
                    <span className="text-[10px] font-bold text-bharti-700 uppercase">
                      {blog.specialty}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                      {blog.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      By {blog.author}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Research Highlights Results */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-bharti-900 border-b border-slate-100 pb-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>Research Papers ({research.length})</span>
            </div>

            {research.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No research papers match the selected tags.</p>
            ) : (
              <div className="space-y-2">
                {research.map((paper) => (
                  <div
                    key={paper.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900">{paper.title}</h4>
                      <p className="text-slate-500 text-[11px]">
                        {paper.journal} ({paper.year})
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
