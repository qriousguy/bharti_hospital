"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Tag, Stethoscope } from "lucide-react";

export default function TagsManagerPage() {
  const router = useRouter();
  const [data, setData] = useState<{ specialties: any[]; tags: any[] }>({
    specialties: [],
    tags: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const res = await fetch("/api/tags");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this taxonomy item?")) return;
    try {
      const res = await fetch(`/api/tags/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchTags();
      }
    } catch {
      // Error
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">
            Specialties & Tags Taxonomy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage global medical specialties and content search filter tags.
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/tags/new")}
          className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4 text-emerald-200" />
          <span>Add Specialty or Tag</span>
        </button>
      </div>

      {/* Specialties List */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-slate-900 font-bold font-serif text-lg border-b border-slate-100 pb-3">
          <Stethoscope className="w-5 h-5 text-cyan-700" />
          <h2>Medical Specialties</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {data.specialties.map((item) => (
            <div
              key={item.id}
              className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between hover:border-cyan-400 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-600" />
                <span className="text-xs font-bold text-slate-800">{item.name}</span>
              </div>

              <button
                onClick={() => handleDelete(item.id)}
                className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                title="Delete specialty"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tags List */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-slate-900 font-bold font-serif text-lg border-b border-slate-100 pb-3">
          <Tag className="w-5 h-5 text-purple-700" />
          <h2>Content Search Tags</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {data.tags.map((item) => (
            <div
              key={item.id}
              className="px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2 hover:border-purple-300 transition-colors"
            >
              <span className="text-xs text-slate-800 font-semibold">#{item.name}</span>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-slate-400 hover:text-rose-600 transition-colors"
                title="Delete tag"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
