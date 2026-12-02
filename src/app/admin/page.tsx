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
  Sparkles,
  ChevronRight,
  TrendingUp,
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
        blogs: bData.count || (bData.data?.length || 0),
        videos: vData.count || (vData.data?.length || 0),
        research: rData.count || (rData.data?.length || 0),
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
      {/* Title & Quick Post Creation Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage Bharti Hospital clinical articles, CME video lectures, research papers, and patient inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <Link
            href="/admin/blogs/new"
            className="px-4 py-2.5 bg-bharti-700 hover:bg-bharti-800 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4 text-cyan-300" />
            <span>New Blog Article</span>
          </Link>
          <Link
            href="/admin/videos/new"
            className="px-4 py-2.5 bg-cyan-800 hover:bg-cyan-900 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4 text-cyan-300" />
            <span>New Video Talk</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 hover:border-bharti-400 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Blog Posts</span>
            <div className="p-2 bg-bharti-50 text-bharti-700 rounded-xl">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-serif text-slate-900">{stats.blogs}</p>
          <Link href="/admin/blogs" className="text-xs font-semibold text-bharti-700 hover:underline flex items-center gap-1">
            <span>Manage blogs</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 hover:border-cyan-400 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Video Posts</span>
            <div className="p-2 bg-cyan-50 text-cyan-700 rounded-xl">
              <Video className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-serif text-slate-900">{stats.videos}</p>
          <Link href="/admin/videos" className="text-xs font-semibold text-cyan-700 hover:underline flex items-center gap-1">
            <span>Manage videos</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 hover:border-indigo-400 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Research Papers</span>
            <div className="p-2 bg-indigo-50 text-indigo-700 rounded-xl">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-serif text-slate-900">{stats.research}</p>
          <Link href="/admin/research" className="text-xs font-semibold text-indigo-700 hover:underline flex items-center gap-1">
            <span>Manage papers</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 hover:border-purple-400 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Active Tags</span>
            <div className="p-2 bg-purple-50 text-purple-700 rounded-xl">
              <Tag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-serif text-slate-900">{stats.tags}</p>
          <Link href="/admin/tags" className="text-xs font-semibold text-purple-700 hover:underline flex items-center gap-1">
            <span>Manage tags</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 hover:border-amber-400 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Inquiries</span>
            <div className="p-2 bg-amber-50 text-amber-700 rounded-xl">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-serif text-slate-900">{stats.inquiries}</p>
          <Link href="/admin/inquiries" className="text-xs font-semibold text-amber-700 hover:underline flex items-center gap-1">
            <span>View inquiries</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Quick Action Navigation Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-bharti-700" />
              <h3 className="font-bold font-serif text-slate-900 text-base">Quick Content Actions</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/blogs/new"
              className="p-4 bg-slate-50 hover:bg-bharti-50 border border-slate-200 hover:border-bharti-300 rounded-xl text-left transition-all space-y-1 group"
            >
              <div className="font-bold text-xs text-slate-900 group-hover:text-bharti-900">Add Blog Article</div>
              <p className="text-[11px] text-slate-500">Standard, External link or PDF attachment</p>
            </Link>

            <Link
              href="/admin/videos/new"
              className="p-4 bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 rounded-xl text-left transition-all space-y-1 group"
            >
              <div className="font-bold text-xs text-slate-900 group-hover:text-cyan-900">Add Video Talk</div>
              <p className="text-[11px] text-slate-500">CME video lectures & talks</p>
            </Link>

            <Link
              href="/admin/research/new"
              className="p-4 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-xl text-left transition-all space-y-1 group"
            >
              <div className="font-bold text-xs text-slate-900 group-hover:text-indigo-900">Add Research Paper</div>
              <p className="text-[11px] text-slate-500">PubMed citations & journals</p>
            </Link>

            <Link
              href="/admin/tags/new"
              className="p-4 bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-300 rounded-xl text-left transition-all space-y-1 group"
            >
              <div className="font-bold text-xs text-slate-900 group-hover:text-purple-900">Add Specialty/Tag</div>
              <p className="text-[11px] text-slate-500">Taxonomy tags & categories</p>
            </Link>
          </div>
        </div>

        {/* Recent Patient Inquiries */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold font-serif text-slate-900 text-base">Recent Patient Inquiries</h3>
            </div>
            <Link href="/admin/inquiries" className="text-xs font-semibold text-bharti-700 hover:underline">
              View all ({stats.inquiries})
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 italic text-center">No patient inquiries received yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{inq.name}</span>
                      <span className="text-slate-400">({inq.email})</span>
                    </div>
                    <p className="text-slate-600 mt-0.5 line-clamp-1 text-[11px]">{inq.message}</p>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full font-semibold text-[10px] shrink-0 ${
                      inq.status === "new"
                        ? "bg-amber-100 text-amber-800 border border-amber-200"
                        : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    {inq.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
