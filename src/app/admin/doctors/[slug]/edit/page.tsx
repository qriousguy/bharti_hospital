"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, UserCheck, Upload, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

export default function EditDoctorBioPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [form, setForm] = useState({
    name: "",
    title: "",
    degrees: "",
    tagline: "",
    photo: "",
    summary: "",
    experienceYears: "",
    publicationsCount: "",
    citationsCount: "",
    booksCount: "",
    qualifications: "",
    positions: "",
    concepts: "",
    awards: "",
  });

  useEffect(() => {
    if (slug) fetchDoctorBio();
  }, [slug]);

  const fetchDoctorBio = async () => {
    try {
      const res = await fetch(`/api/doctors/${slug}`);
      const json = await res.json();

      if (json.success && json.data) {
        setForm({
          name: json.data.name || "",
          title: json.data.title || "",
          degrees: json.data.degrees || "",
          tagline: json.data.tagline || "",
          photo: json.data.photo || "",
          summary: json.data.summary || "",
          experienceYears: json.data.experienceYears || "",
          publicationsCount: json.data.publicationsCount || "",
          citationsCount: json.data.citationsCount || "",
          booksCount: json.data.booksCount || "",
          qualifications: json.data.qualifications || "",
          positions: json.data.positions || "",
          concepts: json.data.concepts || "",
          awards: json.data.awards || "",
        });
      } else {
        setMessage({ type: "error", text: "Failed to load doctor profile." });
      }
    } catch {
      setMessage({ type: "error", text: "Network error loading doctor profile." });
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (json.success && json.fileUrl) {
        setForm((prev) => ({ ...prev, photo: json.fileUrl }));
        setMessage({ type: "success", text: "Photo uploaded successfully." });
      } else {
        setMessage({ type: "error", text: json.error || "Failed to upload photo." });
      }
    } catch {
      setMessage({ type: "error", text: "Error uploading file." });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/doctors/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      if (json.success) {
        setMessage({ type: "success", text: "Doctor biography updated successfully!" });
        setTimeout(() => {
          router.push("/admin/doctors");
        }, 1500);
      } else {
        setMessage({ type: "error", text: json.error || "Failed to update profile." });
      }
    } catch {
      setMessage({ type: "error", text: "Network error saving profile." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-500 font-sans">
        Loading doctor biography profile...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/admin/doctors"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-bharti-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Founders Manager</span>
        </Link>
        <span className="text-xs font-bold text-bharti-800 bg-bharti-50 px-3 py-1 rounded-full border border-bharti-200">
          Editing: {form.name}
        </span>
      </div>

      {/* Alert Banner */}
      {message && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-8">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-bold font-sans text-slate-900">
            Edit Biography & Academic Profile
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Update executive summary, photo, clinical statistics, academic degrees, and honors.
          </p>
        </div>

        {/* Basic Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">Department Title / Role</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">Academic Degrees & Fellowships</label>
            <input
              type="text"
              value={form.degrees}
              onChange={(e) => setForm({ ...form, degrees: e.target.value })}
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">Specialization Tagline / Subtitle</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Photo Upload Section */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 block">Doctor Profile Photo</label>
          <div className="flex items-center gap-4">
            {form.photo ? (
              <img
                src={form.photo}
                alt="Preview"
                className="w-16 h-20 object-cover rounded-xl border border-slate-200 shadow-xs"
              />
            ) : (
              <div className="w-16 h-20 bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center text-xs text-slate-400">
                No Photo
              </div>
            )}

            <div className="flex-1 space-y-2">
              <input
                type="text"
                value={form.photo}
                onChange={(e) => setForm({ ...form, photo: e.target.value })}
                placeholder="/dr_sanjay_kalra.jpg or https://..."
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium"
              />
              <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? "Uploading..." : "Upload New Photo File"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Clinical Statistics Bar */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 block">Impact Statistics & Numbers</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-[10px] font-bold text-slate-500 block uppercase">Experience Years</span>
              <input
                type="text"
                value={form.experienceYears}
                onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 block uppercase">Publications</span>
              <input
                type="text"
                value={form.publicationsCount}
                onChange={(e) => setForm({ ...form, publicationsCount: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 block uppercase">Citations</span>
              <input
                type="text"
                value={form.citationsCount}
                onChange={(e) => setForm({ ...form, citationsCount: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 block uppercase">Books Authored</span>
              <input
                type="text"
                value={form.booksCount}
                onChange={(e) => setForm({ ...form, booksCount: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">Biography & Executive Summary</label>
          <textarea
            rows={4}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            required
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-normal leading-relaxed focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all"
          />
        </div>

        {/* Multiline Fields (Qualifications, Leadership Roles, Scientific Concepts, Honors) */}
        <div className="space-y-6 pt-4 border-t border-slate-100">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              Academic Qualifications (One per line)
            </label>
            <textarea
              rows={4}
              value={form.qualifications}
              onChange={(e) => setForm({ ...form, qualifications: e.target.value })}
              placeholder="DM (Endocrinology) — AIIMS New Delhi&#10;MD (General Medicine) — MDU Rohtak"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-normal leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              Leadership & Hospital Positions (One per line)
            </label>
            <textarea
              rows={4}
              value={form.positions}
              onChange={(e) => setForm({ ...form, positions: e.target.value })}
              placeholder="Head, Department of Endocrinology — Bharti Hospital&#10;Past President — Endocrine Society of India (ESI)"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-normal leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              Pioneering Scientific Concepts & Focus Areas (Format: Title — Description)
            </label>
            <textarea
              rows={4}
              value={form.concepts}
              onChange={(e) => setForm({ ...form, concepts: e.target.value })}
              placeholder="GlucoCoper — World's first validated psychological tool to measure coping mechanisms in diabetes."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-normal leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              Honors, Fellowships & Awards (One per line)
            </label>
            <textarea
              rows={4}
              value={form.awards}
              onChange={(e) => setForm({ ...form, awards: e.target.value })}
              placeholder="DAWN Award for Excellence in Diabetes Care&#10;Fellow of the Royal College of Physicians (FRCP), Edinburgh"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-normal leading-relaxed"
            />
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-100">
          <Link
            href="/admin/doctors"
            className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2"
          >
            <Save className="w-4 h-4 text-cyan-300" />
            <span>{saving ? "Saving Changes..." : "Save Doctor Biography"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
