"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Upload, AlertCircle, Loader2 } from "lucide-react";

export default function EditVideoPage() {
  const router = useRouter();
  const params = useParams();
  const videoId = params?.id as string;

  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    videoUrl: "",
    thumbnail: "",
    duration: "15 mins",
    speaker: "Dr. Sanjay Kalra",
    specialty: "Endocrinology",
    tags: "",
    date: "",
  });

  useEffect(() => {
    if (videoId) {
      fetchVideoDetails();
    }
  }, [videoId]);

  const fetchVideoDetails = async () => {
    try {
      const res = await fetch(`/api/videos/${videoId}`);
      const data = await res.json();
      if (res.ok && data.success) {
        const vid = data.data;
        setFormData({
          title: vid.title || "",
          videoUrl: vid.videoUrl || "",
          thumbnail: vid.thumbnail || "",
          duration: vid.duration || "15 mins",
          speaker: vid.speaker || "Dr. Sanjay Kalra",
          specialty: vid.specialty || "Endocrinology",
          tags: Array.isArray(vid.tags) ? vid.tags.join(", ") : vid.tags || "",
          date: vid.date || "",
        });
      } else {
        setError(data.error || "Video post not found.");
      }
    } catch {
      setError("Failed to fetch video details.");
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      ...formData,
      tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    try {
      const res = await fetch(`/api/videos/${videoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        router.push("/admin/videos");
      } else {
        setError(data.error || "Failed to update video post.");
      }
    } catch {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-slate-400 gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-cyan-500" />
        <span>Loading video lecture details...</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/videos")}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl transition-colors"
            title="Back to Videos List"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold font-serif text-white">Edit Video Lecture</h1>
            <p className="text-xs text-slate-400">Update video URL, thumbnail, duration, or tags.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/admin/videos")}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold text-xs flex items-center gap-2 shadow-lg transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-950/60 border border-red-800 text-red-300 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300">Video Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Video title..."
            className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-bold"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300">Video URL (YouTube Embed or MP4 Direct Link) *</label>
          <input
            type="url"
            required
            value={formData.videoUrl}
            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
            placeholder="https://www.youtube.com/embed/..."
            className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Speaker *</label>
            <select
              value={formData.speaker}
              onChange={(e) => setFormData({ ...formData, speaker: e.target.value })}
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
            >
              <option value="Dr. Sanjay Kalra">Dr. Sanjay Kalra</option>
              <option value="Dr. Bharti Kalra">Dr. Bharti Kalra</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Duration *</label>
            <input
              type="text"
              required
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g., 25 mins"
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Specialty *</label>
            <select
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
            >
              <option value="Endocrinology">Endocrinology</option>
              <option value="Gynaecology & Obstetrics">Gynaecology & Obstetrics</option>
              <option value="Metabolic Medicine">Metabolic Medicine</option>
              <option value="Diabetes Care">Diabetes Care</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Tags (Comma-separated) *</label>
            <input
              type="text"
              required
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="PCOS, Women's Health, CME"
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        {/* Thumbnail Image */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Thumbnail Image (URL or Upload)</label>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <input
              type="text"
              value={formData.thumbnail}
              onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
              placeholder="https://images.unsplash.com/... or upload thumbnail"
              className="flex-1 w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <label className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-2 shrink-0 border border-slate-700 transition-colors w-full sm:w-auto justify-center">
              <Upload className="w-4 h-4 text-cyan-400" />
              <span>Upload Thumbnail</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const data = new FormData();
                  data.append("file", file);
                  try {
                    const res = await fetch("/api/upload", { method: "POST", body: data });
                    const json = await res.json();
                    if (json.success) {
                      setFormData((prev) => ({ ...prev, thumbnail: json.url }));
                    } else {
                      alert(json.error || "Upload failed");
                    }
                  } catch {
                    alert("Upload error");
                  }
                }}
              />
            </label>
          </div>

          {formData.thumbnail && (
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 mt-2">
              <img src={formData.thumbnail} alt="Thumbnail Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
