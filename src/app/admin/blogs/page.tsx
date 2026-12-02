"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Search, ExternalLink, Download, FileText } from "lucide-react";

export default function BlogManagerPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog article?")) return;
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchBlogs();
      }
    } catch {
      // Error
    }
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">
            Blogs & Articles Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, tag, and publish clinical blog posts, external journal links, or PDF attachments.
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/blogs/new")}
          className="px-4 py-2.5 bg-bharti-700 hover:bg-bharti-800 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4 text-cyan-300" />
          <span>Add New Article</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author, or specialty..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-bharti-500 focus:bg-white transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        </div>

        <div className="text-xs text-slate-500 font-semibold">
          Showing <span className="text-slate-900 font-bold">{filteredBlogs.length}</span> articles
        </div>
      </div>

      {/* Blogs Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Article Title & Format</th>
                <th className="p-4">Author</th>
                <th className="p-4">Specialty & Tags</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500 italic">
                    No articles found matching your search.
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      {blog.coverImage ? (
                        <img
                          src={blog.coverImage}
                          alt={blog.title}
                          className="w-14 h-11 object-cover rounded-xl bg-slate-100 shrink-0 border border-slate-200"
                        />
                      ) : (
                        <div className="w-14 h-11 rounded-xl bg-bharti-50 border border-bharti-100 flex items-center justify-center text-bharti-700 shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 max-w-sm line-clamp-1 text-sm font-serif">
                            {blog.title}
                          </h4>

                          {blog.linkType === "pdf" && (
                            <span className="px-2 py-0.5 bg-rose-100 text-rose-700 font-bold text-[10px] rounded flex items-center gap-1 shrink-0">
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </span>
                          )}

                          {blog.linkType === "external" && (
                            <span className="px-2 py-0.5 bg-cyan-100 text-cyan-800 font-bold text-[10px] rounded flex items-center gap-1 shrink-0">
                              <ExternalLink className="w-3 h-3" />
                              <span>External</span>
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 max-w-sm line-clamp-1">{blog.excerpt}</p>
                      </div>
                    </td>

                    <td className="p-4 font-bold text-slate-700">{blog.author}</td>

                    <td className="p-4 space-y-1">
                      <span className="inline-block px-2.5 py-0.5 bg-bharti-50 text-bharti-800 border border-bharti-200 rounded-md text-[10px] font-bold">
                        {blog.specialty}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {Array.isArray(blog.tags) &&
                          blog.tags.map((t: string) => (
                            <span key={t} className="text-[10px] text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                              #{t}
                            </span>
                          ))}
                      </div>
                    </td>

                    <td className="p-4 text-slate-500 font-medium">{blog.date}</td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => router.push(`/admin/blogs/${blog.id}/edit`)}
                        className="p-2 text-slate-600 hover:text-bharti-800 bg-slate-100 hover:bg-bharti-50 rounded-xl transition-colors"
                        title="Edit Blog Article"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(blog.id)}
                        className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors"
                        title="Delete Blog Article"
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
