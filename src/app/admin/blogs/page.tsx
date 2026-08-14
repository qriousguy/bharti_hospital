"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Search } from "lucide-react";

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
    if (!confirm("Are you sure you want to delete this blog post?")) return;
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif text-white">Blog Posts Manager</h1>
          <p className="text-xs text-slate-400">Create, edit, tag, and publish clinical blog articles.</p>
        </div>

        <button
          onClick={() => router.push("/admin/blogs/new")}
          className="px-4 py-2.5 bg-bharti-600 hover:bg-bharti-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Blog Post</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search blogs by title, author, or specialty..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-bharti-500"
        />
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
      </div>

      {/* Blogs Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Cover & Title</th>
              <th className="p-4">Author</th>
              <th className="p-4">Specialty & Tags</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {filteredBlogs.map((blog) => (
              <tr key={blog.id} className="hover:bg-slate-900/50 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-12 h-10 object-cover rounded-lg bg-slate-800 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-white max-w-xs line-clamp-1">{blog.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{blog.excerpt}</p>
                  </div>
                </td>
                <td className="p-4 font-semibold text-slate-300">{blog.author}</td>
                <td className="p-4 space-y-1">
                  <span className="inline-block px-2 py-0.5 bg-bharti-900/80 text-cyan-300 rounded text-[10px] font-bold">
                    {blog.specialty}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {Array.isArray(blog.tags) &&
                      blog.tags.map((t: string) => (
                        <span key={t} className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                  </div>
                </td>
                <td className="p-4 text-slate-400">{blog.date}</td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => router.push(`/admin/blogs/${blog.id}/edit`)}
                    className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    title="Edit Blog Article"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="p-1.5 text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-900/60 rounded-lg transition-colors"
                    title="Delete Blog Article"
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
