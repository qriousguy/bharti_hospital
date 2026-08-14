"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BookOpen,
  Video,
  FileText,
  Tag,
  MessageSquare,
  Plus,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    blogs: 0,
    videos: 0,
    research: 0,
    tags: 0,
    inquiries: 0,
  });

  const [recentInquiries, setRecentInquiries] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [bRes, vRes, rRes, tRes, iRes] = await Promise.all([
        fetch("/api/blogs"),
        fetch("/api/videos"),
        fetch("/api/research"),
        fetch("/api/tags"),
        fetch("/api/inquiries"),
      ]);

      const [bData, vData, rData, tData, iData] = await Promise.all([
        bRes.json(),
        vRes.json(),
        rRes.json(),
        tRes.json(),
        iRes.json(),
      ]);

      setStats({
        blogs: bData.count || 0,
        videos: vData.count || 0,
        research: rData.count || 0,
        tags: (tData.tags?.length || 0) + (tData.specialties?.length || 0),
        inquiries: iData.data?.length || 0,
      });

      if (iData.data) {
        setRecentInquiries(iData.data.slice(0, 5));
      }
    } catch {
      // Graceful catch
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif text-white">CRM Dashboard Overview</h1>
          <p className="text-xs text-slate-400">
            Manage Bharti Hospital video posts, blog posts, research highlights, and patient inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/blogs"
            className="px-3.5 py-2 bg-bharti-600 hover:bg-bharti-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>New Blog</span>
          </Link>
          <Link
            href="/admin/videos"
            className="px-3.5 py-2 bg-cyan-700 hover:bg-cyan-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>New Video</span>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Blog Posts</span>
            <BookOpen className="w-4 h-4 text-bharti-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{stats.blogs}</p>
          <Link href="/admin/blogs" className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1">
            Manage blogs <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Video Posts</span>
            <Video className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{stats.videos}</p>
          <Link href="/admin/videos" className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1">
            Manage videos <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Research Papers</span>
            <FileText className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{stats.research}</p>
          <Link href="/admin/research" className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1">
            Manage papers <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Active Tags</span>
            <Tag className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{stats.tags}</p>
          <Link href="/admin/tags" className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1">
            Manage tags <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Contact Inquiries</span>
            <MessageSquare className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{stats.inquiries}</p>
          <Link href="/admin/inquiries" className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1">
            View inquiries <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Recent Contact Submissions */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold text-white">Recent Contact Form Inquiries</h3>
            <p className="text-xs text-slate-400">Submissions received from website visitors</p>
          </div>
          <Link
            href="/admin/inquiries"
            className="text-xs text-cyan-400 font-semibold hover:underline"
          >
            View all ({stats.inquiries})
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 italic">No inquiries received yet.</p>
        ) : (
          <div className="divide-y divide-slate-800">
            {recentInquiries.map((inq) => (
              <div key={inq.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{inq.name}</span>
                    <span className="text-slate-400">({inq.email})</span>
                  </div>
                  <p className="text-slate-300 mt-0.5 line-clamp-1">{inq.message}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-semibold text-[10px] ${
                      inq.status === "new"
                        ? "bg-amber-950 text-amber-400 border border-amber-800"
                        : "bg-emerald-950 text-emerald-400 border border-emerald-800"
                    }`}
                  >
                    {inq.status.toUpperCase()}
                  </span>
                  <span className="text-slate-500">{inq.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
