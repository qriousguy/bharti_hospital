"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Search as SearchIcon,
  Filter,
  FileText,
  Video,
  BookOpen,
  Tag,
  ExternalLink,
  Download,
  Stethoscope,
  X,
  ChevronRight,
  ArrowLeft,
  Play,
  Calendar,
  User,
  Loader2,
  Sparkles,
} from "lucide-react";

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "all";
  const initialTag = searchParams.get("tag") || "";
  const initialSpecialty = searchParams.get("specialty") || "";

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeTag, setActiveTag] = useState(initialTag);
  const [activeSpecialty, setActiveSpecialty] = useState(initialSpecialty);

  const [loading, setLoading] = useState(true);
  const [indexData, setIndexData] = useState<{
    blogs: any[];
    videos: any[];
    research: any[];
    tags: any[];
  } | null>(null);
  const [results, setResults] = useState<{
    blogs: any[];
    videos: any[];
    research: any[];
    tags: any[];
  }>({
    blogs: [],
    videos: [],
    research: [],
    tags: [],
  });

  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/search-index.json")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setIndexData(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const q = (searchParams.get("q") || "").trim();
    const cat = searchParams.get("category") || "all";
    const t = (searchParams.get("tag") || "").trim();
    const spec = (searchParams.get("specialty") || "").trim();

    setQuery(q);
    setActiveCategory(cat);
    setActiveTag(t);
    setActiveSpecialty(spec);

    if (!indexData) return;

    const qLower = q.toLowerCase();
    const tagLower = t.toLowerCase();
    const specLower = spec.toLowerCase();

    const filteredBlogs = (indexData.blogs || [])
      .filter((b: any) => {
        const bTags: string[] = Array.isArray(b.tags) ? b.tags : [];
        if (specLower && String(b.specialty || "").toLowerCase() !== specLower) return false;
        if (tagLower && !bTags.some((tag) => tag.toLowerCase().includes(tagLower))) return false;
        if (qLower) {
          const hay = [b.title, b.excerpt, b.content, b.author, b.specialty, ...bTags]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      })
      .map((b: any) => {
        const targetType =
          b.linkType === "external" && b.externalUrl
            ? "external"
            : b.linkType === "pdf" && b.pdfUrl
            ? "pdf"
            : "article";
        const targetUrl =
          targetType === "external"
            ? b.externalUrl
            : targetType === "pdf"
            ? b.pdfUrl
            : `/blogs/${b.slug}`;
        return { ...b, targetType, targetUrl };
      });

    const filteredVideos = (indexData.videos || [])
      .filter((v: any) => {
        const vTags: string[] = Array.isArray(v.tags) ? v.tags : [];
        if (specLower && String(v.specialty || "").toLowerCase() !== specLower) return false;
        if (tagLower && !vTags.some((tag) => tag.toLowerCase().includes(tagLower))) return false;
        if (qLower) {
          const hay = [v.title, v.speaker, v.specialty, ...vTags].join(" ").toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      })
      .map((v: any) => ({ ...v, targetUrl: v.videoUrl }));

    const filteredResearch = (indexData.research || [])
      .filter((r: any) => {
        const rTags: string[] = Array.isArray(r.tags) ? r.tags : [];
        if (specLower && String(r.specialty || "").toLowerCase() !== specLower) return false;
        if (tagLower && !rTags.some((tag) => tag.toLowerCase().includes(tagLower))) return false;
        if (qLower) {
          const hay = [r.title, r.journal, r.year, r.summary, r.authors, r.specialty, ...rTags]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      })
      .map((r: any) => ({
        ...r,
        excerpt: r.summary,
        targetUrl: r.link || "#",
      }));

    const filteredTags = (indexData.tags || []).filter((tagItem: any) => {
      if (!qLower) return true;
      return String(tagItem.name || "").toLowerCase().includes(qLower);
    });

    setResults({
      blogs: filteredBlogs,
      videos: filteredVideos,
      research: filteredResearch,
      tags: filteredTags,
    });
    setTotalCount(filteredBlogs.length + filteredVideos.length + filteredResearch.length);
  }, [searchParams, indexData]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query, activeCategory, activeTag, activeSpecialty);
  };

  const executeSearch = (qStr: string, catStr: string = "all", tStr: string = "", specStr: string = "") => {
    const params = new URLSearchParams();
    if (qStr.trim()) params.set("q", qStr.trim());
    if (catStr !== "all") params.set("category", catStr);
    if (tStr) params.set("tag", tStr);
    if (specStr) params.set("specialty", specStr);

    router.push(`/search?${params.toString()}`);
  };

  const quickTopics = [
    { label: "Gestational Diabetes", query: "Gestational Diabetes" },
    { label: "Insulin Resistance", query: "Insulin Resistance" },
    { label: "Thyroid & Metabolic", query: "Thyroid" },
    { label: "Dr. Sanjay Kalra", query: "Dr. Sanjay Kalra" },
    { label: "Dr. Bharti Kalra", query: "Dr. Bharti Kalra" },
    { label: "PCOS & Gynaecology", query: "PCOS" },
  ];

  const setCategoryFilter = (cat: string) => {
    setActiveCategory(cat);
    executeSearch(query, cat, activeTag, activeSpecialty);
  };

  const clearAllFilters = () => {
    setQuery("");
    setActiveCategory("all");
    setActiveTag("");
    setActiveSpecialty("");
    router.push("/search");
  };

  const renderBlogCard = (blog: any) => (
    <div
      key={blog.id}
      className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 items-start justify-between"
    >
      <div className="flex flex-col sm:flex-row gap-5 flex-1">
        {blog.coverImage && (
          <div className="relative w-full sm:w-48 h-36 rounded-xl overflow-hidden bg-slate-100 shrink-0">
            <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
            <span className="absolute top-2 left-2 bg-bharti-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded">
              {blog.specialty}
            </span>
          </div>
        )}

        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 bg-bharti-50 text-bharti-800 font-semibold text-[11px] rounded-md">
              Clinical Blog
            </span>

            {blog.linkType === "pdf" && (
              <span className="px-2 py-0.5 bg-rose-100 text-rose-700 font-bold text-[10px] rounded flex items-center gap-1">
                <Download className="w-3 h-3" />
                <span>PDF Document</span>
              </span>
            )}

            {blog.linkType === "external" && (
              <span className="px-2 py-0.5 bg-cyan-100 text-cyan-800 font-bold text-[10px] rounded flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                <span>External Link</span>
              </span>
            )}

            <span className="text-[11px] text-slate-400">• {blog.date}</span>
          </div>

          <h3 className="text-lg font-bold font-serif text-slate-900 leading-snug">
            {blog.title}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {blog.excerpt}
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
            <span className="font-semibold text-slate-700">By {blog.author}</span>
            <div className="flex flex-wrap gap-1">
              {blog.tags.map((t: string) => (
                <button
                  key={t}
                  onClick={() => executeSearch("", "all", t, "")}
                  className="text-[10px] bg-slate-100 text-slate-600 hover:bg-bharti-50 hover:text-bharti-800 px-2 py-0.5 rounded transition-colors"
                >
                  #{t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
        {blog.targetType === "external" ? (
          <a
            href={blog.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <span>External Article</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : blog.targetType === "pdf" ? (
          <a
            href={blog.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <span>View PDF</span>
            <Download className="w-3.5 h-3.5" />
          </a>
        ) : (
          <Link
            href={blog.targetUrl}
            className="w-full sm:w-auto px-4 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <span>Read Article</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );

  const renderVideoCard = (video: any) => (
    <div
      key={video.id}
      className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 items-start justify-between"
    >
      <div className="flex flex-col sm:flex-row gap-5 flex-1">
        <div className="relative w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-slate-900 shrink-0 group">
          <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
            <Play className="w-6 h-6 text-white fill-white" />
          </div>
        </div>

        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-cyan-100 text-cyan-800 font-semibold text-[11px] rounded-md flex items-center gap-1">
              <Video className="w-3 h-3 text-cyan-700" />
              <span>Video Talk</span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium">{video.specialty}</span>
          </div>

          <h3 className="text-lg font-bold font-serif text-slate-900 leading-snug">
            {video.title}
          </h3>

          <p className="text-xs text-slate-600">
            Clinical talk by <strong className="text-slate-800">{video.speaker}</strong>
          </p>

          <div className="flex flex-wrap gap-1 pt-1">
            {video.tags.map((t: string) => (
              <button
                key={t}
                onClick={() => executeSearch("", "all", t, "")}
                className="text-[10px] bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-cyan-800 px-2 py-0.5 rounded transition-colors"
              >
                #{t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full sm:w-auto shrink-0">
        <a
          href={video.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-4 py-2.5 bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>Watch Video</span>
        </a>
      </div>
    </div>
  );

  const renderResearchCard = (paper: any) => (
    <div
      key={paper.id}
      className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 items-start justify-between"
    >
      <div className="space-y-2 flex-1">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 font-semibold text-[11px] rounded-md">
            Research Paper
          </span>
          <span className="text-xs font-bold text-slate-700">{paper.journal} ({paper.year})</span>
        </div>

        <h3 className="text-lg font-bold font-serif text-slate-900 leading-snug">
          {paper.title}
        </h3>

        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
          {paper.excerpt}
        </p>

        <p className="text-xs text-slate-500 font-medium">
          Authors: <span className="text-slate-800 font-semibold">{paper.authors}</span>
        </p>
      </div>

      <div className="w-full sm:w-auto shrink-0">
        {paper.targetUrl && paper.targetUrl !== "#" ? (
          <a
            href={paper.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 bg-indigo-900 hover:bg-indigo-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <span>PubMed Paper</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs text-slate-400 font-medium">Citation Record</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-bharti-500 selection:text-white">
      <Header />

      <main className="flex-1 pb-20">
        {/* Modern Redesigned Hero Search Bar Banner */}
        <div className="relative bg-slate-950 text-white py-14 overflow-hidden border-b border-slate-800">
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-bharti-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Homepage</span>
              </Link>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[11px] text-cyan-300 font-semibold">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>Real-Time Clinical Search</span>
              </div>
            </div>

            <div className="text-center space-y-2">
              <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
                Search Clinical Insights
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
                Search across clinical articles, PubMed research papers, video lectures, and medical tags.
              </p>
            </div>

            {/* Premium Redesigned Glassmorphic Search Input Box */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-bharti-500 via-cyan-500 to-indigo-500 rounded-2xl blur-md opacity-40 group-hover:opacity-75 transition duration-500" />
              
              <div className="relative flex items-center bg-slate-900/95 border border-slate-700/80 rounded-2xl p-1.5 shadow-2xl backdrop-blur-xl">
                <SearchIcon className="w-5 h-5 text-cyan-400 ml-4 shrink-0" />
                
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, research papers, doctors, tags..."
                  className="w-full pl-3 pr-4 py-3 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none font-medium"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      executeSearch("", activeCategory, activeTag, activeSpecialty);
                    }}
                    className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors mr-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 bg-bharti-600 hover:bg-bharti-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all shrink-0"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Quick Topic Chips */}
            <div className="space-y-2 pt-2 text-center">
              <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
                Popular Search Topics:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
                {quickTopics.map((topic) => (
                  <button
                    key={topic.label}
                    onClick={() => {
                      setQuery(topic.query);
                      executeSearch(topic.query, "all", "", "");
                    }}
                    className="px-3 py-1 bg-slate-900/90 hover:bg-bharti-950 border border-slate-800 hover:border-bharti-500 text-slate-300 hover:text-white rounded-full text-xs font-medium transition-all shadow-xs"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Search Filter Badge */}
            {(initialQuery || initialTag || initialSpecialty || activeCategory !== "all") && (
              <div className="flex items-center justify-center gap-2 flex-wrap pt-2 text-xs">
                <span className="text-slate-400 font-semibold">Filtered by:</span>
                {initialQuery && (
                  <span className="px-3 py-1 bg-slate-900 border border-slate-700 text-cyan-300 rounded-lg">
                    "{initialQuery}"
                  </span>
                )}
                {initialTag && (
                  <span className="px-3 py-1 bg-slate-900 border border-slate-700 text-purple-300 rounded-lg">
                    #{initialTag}
                  </span>
                )}
                {initialSpecialty && (
                  <span className="px-3 py-1 bg-slate-900 border border-slate-700 text-emerald-300 rounded-lg">
                    Specialty: {initialSpecialty}
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-rose-400 hover:underline font-semibold ml-2"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Tabs Section */}
        <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
              <button
                onClick={() => setCategoryFilter("all")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === "all"
                    ? "bg-bharti-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <span>All Results</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">
                  {totalCount}
                </span>
              </button>

              <button
                onClick={() => setCategoryFilter("blogs")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === "blogs"
                    ? "bg-bharti-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Clinical Articles</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">
                  {results.blogs.length}
                </span>
              </button>

              <button
                onClick={() => setCategoryFilter("videos")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === "videos"
                    ? "bg-cyan-800 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Video className="w-3.5 h-3.5 text-cyan-300" />
                <span>Video Talks</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">
                  {results.videos.length}
                </span>
              </button>

              <button
                onClick={() => setCategoryFilter("research")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === "research"
                    ? "bg-indigo-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-indigo-300" />
                <span>Research Papers</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">
                  {results.research.length}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-slate-400 gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-bharti-600" />
              <span className="text-sm font-medium">Searching medical database...</span>
            </div>
          ) : totalCount === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4 max-w-lg mx-auto shadow-xs">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <SearchIcon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-serif text-slate-900">No content matches your search</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Try searching for terms like "Gestational Diabetes", "Dr. Sanjay Kalra", or selecting one of the popular topics above.
              </p>
              <button
                onClick={clearAllFilters}
                className="px-4 py-2 bg-bharti-900 text-white text-xs font-semibold rounded-xl hover:bg-bharti-800 transition-colors"
              >
                Clear Search & Show All Content
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Category: Blogs */}
              {(activeCategory === "all" || activeCategory === "blogs") && results.blogs.length > 0 && (
                <div className="space-y-4">
                  {activeCategory === "all" && (
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                      <BookOpen className="w-4 h-4 text-bharti-700" />
                      <h2 className="font-serif font-bold text-slate-900 text-base">
                        Clinical Articles & Blogs ({results.blogs.length})
                      </h2>
                    </div>
                  )}
                  <div className="space-y-4">{results.blogs.map(renderBlogCard)}</div>
                </div>
              )}

              {/* Category: Videos */}
              {(activeCategory === "all" || activeCategory === "videos") && results.videos.length > 0 && (
                <div className="space-y-4 pt-4">
                  {activeCategory === "all" && (
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                      <Video className="w-4 h-4 text-cyan-700" />
                      <h2 className="font-serif font-bold text-slate-900 text-base">
                        Video Talks & CME Lectures ({results.videos.length})
                      </h2>
                    </div>
                  )}
                  <div className="space-y-4">{results.videos.map(renderVideoCard)}</div>
                </div>
              )}

              {/* Category: Research */}
              {(activeCategory === "all" || activeCategory === "research") && results.research.length > 0 && (
                <div className="space-y-4 pt-4">
                  {activeCategory === "all" && (
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                      <FileText className="w-4 h-4 text-indigo-700" />
                      <h2 className="font-serif font-bold text-slate-900 text-base">
                        Research Publications & Citations ({results.research.length})
                      </h2>
                    </div>
                  )}
                  <div className="space-y-4">{results.research.map(renderResearchCard)}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-400 gap-2">
        <Loader2 className="w-6 h-6 animate-spin text-bharti-600" />
        <span>Loading search portal...</span>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
