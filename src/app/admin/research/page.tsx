"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Search, ExternalLink, FileText } from "lucide-react";

export default function ResearchManagerPage() {
  const router = useRouter();
  const [research, setResearch] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResearch();
  }, []);

  const fetchResearch = async () => {
    try {
      const res = await fetch("/api/research");
      const data = await res.json();
      if (data.success) {
        setResearch(data.data);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this research paper?")) return;
    try {
      const res = await fetch(`/api/research/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchResearch();
      }
    } catch {
      // Error
    }
  };

  const filteredResearch = research.filter(
    (r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.journal.toLowerCase().includes(search.toLowerCase()) ||
      r.authors.toLowerCase().includes(search.toLowerCase()) ||
      r.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">
            Research Publications Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage medical publications, PubMed journal citations, and research highlights.
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/research/new")}
          className="px-4 py-2.5 bg-indigo-800 hover:bg-indigo-900 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4 text-cyan-300" />
          <span>Add Research Paper</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search research by title, journal, or authors..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        </div>

        <div className="text-xs text-slate-500 font-semibold">
          Showing <span className="text-slate-900 font-bold">{filteredResearch.length}</span> papers
        </div>
      </div>

      {/* Research Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Title & Abstract</th>
                <th className="p-4">Journal & Year</th>
                <th className="p-4">Authors & Specialty</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredResearch.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500 italic">
                    No research papers found matching your search.
                  </td>
                </tr>
              ) : (
                filteredResearch.map((paper) => (
                  <tr key={paper.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <h4 className="font-bold text-slate-900 max-w-md font-serif text-sm">{paper.title}</h4>
                      <p className="text-[11px] text-slate-500 max-w-md line-clamp-2 mt-1">{paper.summary}</p>
                    </td>

                    <td className="p-4 font-bold text-slate-700">
                      <div>{paper.journal}</div>
                      <div className="text-[11px] text-indigo-700 font-semibold mt-0.5">Year: {paper.year}</div>
                    </td>

                    <td className="p-4 space-y-1">
                      <div className="text-slate-800 font-semibold">{paper.authors}</div>
                      <span className="inline-block px-2.5 py-0.5 bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-md text-[10px] font-bold">
                        {paper.specialty}
                      </span>
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => router.push(`/admin/research/${paper.id}/edit`)}
                        className="p-2 text-slate-600 hover:text-indigo-800 bg-slate-100 hover:bg-indigo-50 rounded-xl transition-colors"
                        title="Edit Research Paper"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(paper.id)}
                        className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors"
                        title="Delete Research Paper"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
