"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Upload, AlertCircle, Loader2, FileText, Globe, File } from "lucide-react";
import RichTextEditor from "@/components/RichTextEditor";

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const blogId = params?.id as string;

  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    coverImage: "",
    author: "Dr. Sanjay Kalra",
    specialty: "Endocrinology",
    tags: "",
    linkType: "article",
    externalUrl: "",
    pdfUrl: "",
    published: true,
  });

  useEffect(() => {
    if (blogId) {
      fetchBlogDetails();
    }
  }, [blogId]);

  const fetchBlogDetails = async () => {
    try {
      const res = await fetch(`/api/blogs/${blogId}`);
      const data = await res.json();
      if (res.ok && data.success) {
        const blog = data.data;
        setFormData({
          title: blog.title || "",
          excerpt: blog.excerpt || "",
          content: blog.content || "",
          coverImage: blog.coverImage || "",
          author: blog.author || "Dr. Sanjay Kalra",
          specialty: blog.specialty || "Endocrinology",
          tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : blog.tags || "",
          linkType: blog.linkType || "article",
          externalUrl: blog.externalUrl || "",
          pdfUrl: blog.pdfUrl || "",
          published: blog.published ?? true,
        });
      } else {
        setError(data.error || "Blog post not found.");
      }
    } catch {
      setError("Failed to fetch blog details.");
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
      const res = await fetch(`/api/blogs/${blogId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        router.push("/admin/blogs");
      } else {
        setError(data.error || "Failed to update blog post.");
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
        <Loader2 className="w-5 h-5 animate-spin text-bharti-500" />
        <span>Loading blog post...</span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/blogs")}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl transition-colors"
            title="Back to Blogs List"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold font-serif text-white">Edit Clinical Blog</h1>
            <p className="text-xs text-slate-400">Update medical article content, PDF attachment, or destination URL.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/admin/blogs")}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 py-2.5 bg-bharti-600 hover:bg-bharti-500 text-white rounded-xl font-semibold text-xs flex items-center gap-2 shadow-lg transition-colors disabled:opacity-50"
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

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
        {/* Title */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300">Blog Article Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Article title..."
            className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-bharti-500 font-serif font-bold"
          />
        </div>

        {/* Link Type Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Post Type & Destination *</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, linkType: "article" })}
              className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                formData.linkType === "article"
                  ? "bg-bharti-950/80 border-bharti-500 text-white ring-1 ring-bharti-500"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <FileText className="w-5 h-5 text-bharti-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">Standard Article</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Opens full reader page with rich HTML text.</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, linkType: "external" })}
              className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                formData.linkType === "external"
                  ? "bg-bharti-950/80 border-bharti-500 text-white ring-1 ring-bharti-500"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <Globe className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">External Link</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Routes user directly to external website.</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, linkType: "pdf" })}
              className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                formData.linkType === "pdf"
                  ? "bg-bharti-950/80 border-bharti-500 text-white ring-1 ring-bharti-500"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <File className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">PDF Document</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Opens/downloads attached PDF paper.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Conditional External URL Field */}
        {formData.linkType === "external" && (
          <div className="space-y-1 bg-slate-900 p-4 rounded-xl border border-slate-800">
            <label className="text-xs font-semibold text-slate-300">External Web Address (URL) *</label>
            <input
              type="url"
              required
              value={formData.externalUrl}
              onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
              placeholder="https://pubmed.ncbi.nlm.nih.gov/..."
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500"
            />
          </div>
        )}

        {/* Conditional PDF Upload Field */}
        {formData.linkType === "pdf" && (
          <div className="space-y-2 bg-slate-900 p-4 rounded-xl border border-slate-800">
            <label className="text-xs font-semibold text-slate-300 block">PDF File Attachment *</label>
            <div className="flex flex-col sm:flex-row gap-3 items-center">
              <input
                type="text"
                required
                value={formData.pdfUrl}
                onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
                placeholder="Upload PDF document or paste PDF link..."
                className="flex-1 w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500"
              />
              <label className="px-4 py-3 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-2 shrink-0 border border-bharti-700 transition-colors w-full sm:w-auto justify-center">
                <Upload className="w-4 h-4 text-cyan-300" />
                <span>Upload PDF File</span>
                <input
                  type="file"
                  accept="application/pdf"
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
                        setFormData((prev) => ({ ...prev, pdfUrl: json.url }));
                      } else {
                        alert(json.error || "PDF upload failed");
                      }
                    } catch {
                      alert("Upload error");
                    }
                  }}
                />
              </label>
            </div>
          </div>
        )}

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Author *</label>
            <select
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500 font-semibold"
            >
              <option value="Dr. Sanjay Kalra">Dr. Sanjay Kalra (Endocrinologist)</option>
              <option value="Dr. Bharti Kalra">Dr. Bharti Kalra (Gynaecologist)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Specialty *</label>
            <select
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500 font-semibold"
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
              placeholder="Gestational Diabetes, PCOS, Thyroid"
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500"
            />
          </div>
        </div>

        {/* Cover Image */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Cover Image (URL or Direct Upload)</label>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <input
              type="text"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              placeholder="https://images.unsplash.com/... or upload image"
              className="flex-1 w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500"
            />
            <label className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-2 shrink-0 border border-slate-700 transition-colors w-full sm:w-auto justify-center">
              <Upload className="w-4 h-4 text-bharti-400" />
              <span>Upload Cover Photo</span>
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
                      setFormData((prev) => ({ ...prev, coverImage: json.url }));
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

          {formData.coverImage && (
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 mt-2">
              <img src={formData.coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Excerpt */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300">Excerpt Summary *</label>
          <textarea
            rows={3}
            required
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            placeholder="Brief summary..."
            className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500 leading-relaxed"
          />
        </div>

        {/* Rich Text Content */}
        {formData.linkType === "article" && (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Full Article Content (Rich Text Editor) *</label>
            <RichTextEditor
              value={formData.content}
              onChange={(val) => setFormData((prev) => ({ ...prev, content: val }))}
            />
          </div>
        )}
      </form>
    </div>
  );
}
