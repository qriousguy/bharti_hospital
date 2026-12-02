"use client";

import React, { useState, useMemo } from "react";
import { Search, Share2, ExternalLink, X, Tag } from "lucide-react";

interface ResearchPaper {
  id: string;
  title: string;
  journal: string;
  year: string;
  link: string;
  summary: string;
  specialty: string;
  tags: string[];
  authors: string;
}

interface ResearchSectionProps {
  papers?: ResearchPaper[];
}

export default function ResearchSection({ papers: initialPapers = [] }: ResearchSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);
  const [shareSuccess, setShareSuccess] = useState<string | null>(null);

  const papers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialPapers.filter((paper) => {
      if (selectedTag) {
        const hasTag = paper.tags.some(
          (t) => t.toLowerCase() === selectedTag.toLowerCase()
        );
        if (!hasTag) return false;
      }
      if (q) {
        const haystack = [
          paper.title,
          paper.journal,
          paper.year,
          paper.summary,
          paper.specialty,
          paper.authors,
          ...paper.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [initialPapers, searchQuery, selectedTag]);

  const handleShare = (paper: ResearchPaper) => {
    navigator.clipboard.writeText(window.location.href);
    setShareSuccess(paper.id);
    setTimeout(() => setShareSuccess(null), 2500);
  };

  return (
    <section id="research" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Search Bar matching PDF exact layout */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold font-serif text-bharti-950 tracking-tight">
              Research Highlights
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Evidence-based medical publications and clinical findings by Bharti Hospital.
            </p>
          </div>

          {/* Search bar matching PDF placeholder: "Search by keyword, journal or year." */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, journal or year."
              className="w-full pl-4 pr-10 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-bharti-600 focus:border-transparent shadow-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
          </div>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedTag === null
                ? "bg-bharti-900 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
            }`}
          >
            All Papers
          </button>
          {["Gestational Diabetes", "Thyroid", "Insulin Resistance", "PCOS"].map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedTag === tag
                  ? "bg-bharti-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Paper Cards Grid matching PDF 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Journal & Year */}
                <div className="flex items-center justify-between text-xs text-slate-500 italic">
                  <span>{paper.journal}, {paper.year}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-bharti-800 bg-bharti-50 px-2 py-0.5 rounded border border-bharti-100">
                    {paper.specialty}
                  </span>
                </div>

                {/* Paper Title */}
                <h3 className="text-lg font-bold font-serif text-slate-900 leading-snug line-clamp-3">
                  {paper.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {paper.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {paper.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded"
                    >
                      <Tag className="w-2.5 h-2.5 text-slate-400" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons matching PDF (Read More | Share) */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6">
                <button
                  onClick={() => setSelectedPaper(paper)}
                  className="text-xs font-semibold text-bharti-900 hover:text-bharti-700 flex items-center gap-1"
                >
                  <span>Read More</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleShare(paper)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-100 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>{shareSuccess === paper.id ? "Link Copied!" : "Share"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Paper Detail Modal */}
      {selectedPaper && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedPaper(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-bharti-700 uppercase tracking-wider">
                {selectedPaper.journal} ({selectedPaper.year})
              </span>
              <h3 className="text-2xl font-bold font-serif text-slate-900">
                {selectedPaper.title}
              </h3>
              <p className="text-xs text-slate-500">Authors: {selectedPaper.authors}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-sm text-slate-700 leading-relaxed">
              <h4 className="font-semibold text-slate-900 mb-2">Abstract & Clinical Findings</h4>
              {selectedPaper.summary}
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedPaper.tags.map((t) => (
                <span key={t} className="px-2.5 py-1 bg-bharti-50 text-bharti-800 text-xs rounded-md font-medium">
                  #{t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedPaper(null)}
                className="px-4 py-2 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200"
              >
                Close
              </button>
              <a
                href={selectedPaper.link}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 text-xs font-semibold text-white bg-bharti-900 rounded-lg hover:bg-bharti-800 flex items-center gap-1.5"
              >
                <span>Full Journal Article</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
