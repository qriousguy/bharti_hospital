"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Search, Play, Video } from "lucide-react";

export default function VideoManagerPage() {
  const router = useRouter();
  const [videos, setVideos] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await fetch("/api/videos");
      const data = await res.json();
      if (data.success) {
        setVideos(data.data);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this video lecture?")) return;
    try {
      const res = await fetch(`/api/videos/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchVideos();
      }
    } catch {
      // Error
    }
  };

  const filteredVideos = videos.filter(
    (v) =>
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.speaker.toLowerCase().includes(search.toLowerCase()) ||
      v.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">
            Video Lectures Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Add, edit, tag, and publish clinical talks & CME video lectures.
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/videos/new")}
          className="px-4 py-2.5 bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4 text-cyan-300" />
          <span>Add New Video Talk</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search videos by title, speaker, or specialty..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        </div>

        <div className="text-xs text-slate-500 font-semibold">
          Showing <span className="text-slate-900 font-bold">{filteredVideos.length}</span> videos
        </div>
      </div>

      {/* Videos Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Thumbnail & Title</th>
                <th className="p-4">Speaker</th>
                <th className="p-4">Specialty & Duration</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredVideos.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500 italic">
                    No video lectures found matching your search.
                  </td>
                </tr>
              ) : (
                filteredVideos.map((video) => (
                  <tr key={video.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="relative w-16 h-10 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-slate-200 group">
                        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 text-white fill-white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 max-w-xs line-clamp-1 text-sm font-serif">{video.title}</h4>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{video.videoUrl}</p>
                      </div>
                    </td>
                    <td className="p-4 font-bold text-slate-700">{video.speaker}</td>
                    <td className="p-4 space-y-1">
                      <span className="inline-block px-2.5 py-0.5 bg-cyan-50 text-cyan-800 border border-cyan-200 rounded-md text-[10px] font-bold">
                        {video.specialty} ({video.duration})
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {Array.isArray(video.tags) &&
                          video.tags.map((t: string) => (
                            <span key={t} className="text-[10px] text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                              #{t}
                            </span>
                          ))}
                      </div>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => router.push(`/admin/videos/${video.id}/edit`)}
                        className="p-2 text-slate-600 hover:text-cyan-800 bg-slate-100 hover:bg-cyan-50 rounded-xl transition-colors"
                        title="Edit Video Lecture"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(video.id)}
                        className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors"
                        title="Delete Video Lecture"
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
