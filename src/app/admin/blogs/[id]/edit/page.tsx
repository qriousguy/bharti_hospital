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

  const [authorSelect, setAuthorSelect] = useState("Dr. Sanjay Kalra");
  const [customAuthor, setCustomAuthor] = useState("");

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
        const authorName = blog.author || "Dr. Sanjay Kalra";

        if (authorName === "Dr. Sanjay Kalra" || authorName === "Dr. Bharti Kalra") {
          setAuthorSelect(authorName);
          setCustomAuthor("");
        } else {
          setAuthorSelect("Other");
          setCustomAuthor(authorName);
        }

        setFormData({
          title: blog.title || "",
          excerpt: blog.excerpt || "",
          content: blog.content || "",
          coverImage: blog.coverImage || "",
          author: authorName,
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

  const handleAuthorSelectChange = (val: string) => {
    setAuthorSelect(val);
    if (val === "Other") {
      setFormData((prev) => ({ ...prev, author: customAuthor || "Dr. Guest Author" }));
    } else {
      setFormData((prev) => ({ ...prev, author: val }));
    }
  };

  const handleCustomAuthorChange = (val: string) => {
    setCustomAuthor(val);
    setFormData((prev) => ({ ...prev, author: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const finalAuthor = authorSelect === "Other" ? customAuthor.trim() : authorSelect;
    if (!finalAuthor) {
      setError("Please specify the author name.");
      setLoading(false);
      return;
    }

    const payload = {
      ...formData,
      author: finalAuthor,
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
      <div className="flex items-center justify-center min-h-[50vh] text-slate-500 gap-2 font-sans">
        <Loader2 className="w-5 h-5 animate-spin text-bharti-600" />
        <span>Loading blog details...</span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 font-sans">
      {/* Top Action Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/blogs")}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
            title="Back to Blogs List"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">Edit Clinical Blog</h1>
            <p className="text-xs text-slate-500">Update medical article content, PDF attachment, or destination URL.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/admin/blogs")}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white rounded-xl font-semibold text-xs flex items-center gap-2 shadow-xs transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4 text-cyan-400" />
            <span>{loading ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2 font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Light Form Card */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        {/* Title */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Blog Article Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Article title..."
            className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white font-serif font-bold transition-all"
          />
        </div>

        {/* Link Type Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Post Format & Destination *</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, linkType: "article" })}
              className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                formData.linkType === "article"
                  ? "bg-bharti-50 border-bharti-400 text-bharti-950 ring-1 ring-bharti-400"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <FileText className="w-5 h-5 text-bharti-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs text-slate-900">Standard Article</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Opens full reader page with rich HTML text.</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, linkType: "external" })}
              className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                formData.linkType === "external"
                  ? "bg-cyan-50 border-cyan-400 text-cyan-950 ring-1 ring-cyan-400"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Globe className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs text-slate-900">External Link</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Routes user directly to external website.</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, linkType: "pdf" })}
              className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                formData.linkType === "pdf"
                  ? "bg-rose-50 border-rose-400 text-rose-950 ring-1 ring-rose-400"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <File className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs text-slate-900">PDF Document</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Opens/downloads attached PDF paper.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Conditional External URL Field */}
        {formData.linkType === "external" && (
          <div className="space-y-1 bg-cyan-50/60 p-4 rounded-xl border border-cyan-200">
            <label className="text-xs font-bold text-cyan-900 block">External Web Address (URL) *</label>
            <input
              type="url"
              required
              value={formData.externalUrl}
              onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
              placeholder="https://pubmed.ncbi.nlm.nih.gov/..."
              className="w-full p-3 bg-white border border-cyan-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        )}

        {/* Conditional PDF Upload Field */}
        {formData.linkType === "pdf" && (
          <div className="space-y-2 bg-rose-50/60 p-4 rounded-xl border border-rose-200">
            <label className="text-xs font-bold text-rose-900 block">PDF File Attachment *</label>
            <div className="flex flex-col sm:flex-row gap-3 items-center">
              <input
                type="text"
                required
                value={formData.pdfUrl}
                onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
                placeholder="Upload PDF document or paste PDF link..."
                className="flex-1 w-full p-3 bg-white border border-rose-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              <label className="px-4 py-3 bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-2 shrink-0 border border-rose-800 transition-colors w-full sm:w-auto justify-center">
                <Upload className="w-4 h-4 text-rose-200" />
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
          {/* Author Field with Others Custom Input Support */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">Author *</label>
            <select
              value={authorSelect}
              onChange={(e) => handleAuthorSelectChange(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white font-semibold"
            >
              <option value="Dr. Sanjay Kalra">Dr. Sanjay Kalra (Endocrinologist)</option>
              <option value="Dr. Bharti Kalra">Dr. Bharti Kalra (Gynaecologist)</option>
              <option value="Other">Other / Visiting Doctor Name...</option>
            </select>

            {authorSelect === "Other" && (
              <div className="pt-2">
                <input
                  type="text"
                  required
                  value={customAuthor}
                  onChange={(e) => handleCustomAuthorChange(e.target.value)}
                  placeholder="Type Doctor / Author Full Name..."
                  className="w-full p-3 bg-white border border-bharti-300 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-bharti-500 font-semibold"
                />
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">Specialty *</label>
            <select
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white font-semibold"
            >
              <option value="Endocrinology">Endocrinology</option>
              <option value="Gynaecology & Obstetrics">Gynaecology & Obstetrics</option>
              <option value="Metabolic Medicine">Metabolic Medicine</option>
              <option value="Diabetes Care">Diabetes Care</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">Tags (Comma-separated) *</label>
            <input
              type="text"
              required
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="Gestational Diabetes, PCOS, Thyroid"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Cover Image */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Cover Image (URL or Direct Upload)</label>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <input
              type="text"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              placeholder="https://images.unsplash.com/... or upload image"
              className="flex-1 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white"
            />
            <label className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-2 shrink-0 border border-slate-200 transition-colors w-full sm:w-auto justify-center">
              <Upload className="w-4 h-4 text-bharti-700" />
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
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 mt-2">
              <img src={formData.coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Excerpt */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Excerpt Summary *</label>
          <textarea
            rows={3}
            required
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            placeholder="Brief summary..."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white leading-relaxed"
          />
        </div>

        {/* Rich Text Content */}
        {formData.linkType === "article" && (
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Full Article Content (Rich Text Editor) *</label>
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
