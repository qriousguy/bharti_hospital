"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Search, ExternalLink } from "lucide-react";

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif text-white">Research Papers Manager</h1>
          <p className="text-xs text-slate-400">Manage medical publications, journal citations, and research highlights.</p>
        </div>

        <button
          onClick={() => router.push("/admin/research/new")}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Research Paper</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search research by title, journal, or authors..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
      </div>

      {/* Research Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Title & Abstract</th>
              <th className="p-4">Journal & Year</th>
              <th className="p-4">Authors & Specialty</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {filteredResearch.map((paper) => (
              <tr key={paper.id} className="hover:bg-slate-900/50 transition-colors">
                <td className="p-4">
                  <h4 className="font-bold text-white max-w-md font-serif text-sm">{paper.title}</h4>
                  <p className="text-[11px] text-slate-400 max-w-md line-clamp-2 mt-1">{paper.summary}</p>
                </td>
                <td className="p-4 font-semibold text-slate-300">
                  <div>{paper.journal}</div>
                  <div className="text-[11px] text-indigo-400 font-normal">Year: {paper.year}</div>
                </td>
                <td className="p-4 space-y-1">
                  <div className="text-slate-300 font-medium">{paper.authors}</div>
                  <span className="inline-block px-2 py-0.5 bg-indigo-950 text-indigo-300 rounded text-[10px] font-bold">
                    {paper.specialty}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {Array.isArray(paper.tags) &&
                      paper.tags.map((t: string) => (
                        <span key={t} className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                  </div>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => router.push(`/admin/research/${paper.id}/edit`)}
                    className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    title="Edit Research Paper"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(paper.id)}
                    className="p-1.5 text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-900/60 rounded-lg transition-colors"
                    title="Delete Research Paper"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
