"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Trash2, Mail, Phone, Calendar, Eye, X, CheckCircle2 } from "lucide-react";

export default function InquiriesManagerPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/inquiries");
      const data = await res.json();
      if (data.success) {
        setInquiries(data.data || []);
      }
    } catch {
      // Fallback
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        fetchInquiries();
      }
    } catch {
      // Error
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchInquiries();
        setSelectedInquiry(null);
      }
    } catch {
      // Error
    }
  };

  const filteredInquiries = inquiries.filter((i) => {
    if (filter === "all") return true;
    return i.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif text-white">Contact Form Inquiries</h1>
          <p className="text-xs text-slate-400">View and respond to inquiries submitted by patients on the website.</p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 text-xs">
          {["all", "new", "contacted", "resolved"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-xl font-semibold capitalize transition-all ${
                filter === s
                  ? "bg-bharti-600 text-white shadow-md"
                  : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Patient Name</th>
              <th className="p-4">Contact Details</th>
              <th className="p-4">Message Snippet</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {filteredInquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500 italic">
                  No inquiries found in this view.
                </td>
              </tr>
            ) : (
              filteredInquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="p-4 font-bold text-white">{inq.name}</td>
                  <td className="p-4 space-y-0.5">
                    <p className="text-slate-300 font-medium">{inq.email}</p>
                    <p className="text-[11px] text-slate-400">{inq.phone}</p>
                  </td>
                  <td className="p-4 max-w-xs">
                    <p className="text-slate-300 line-clamp-2">{inq.message}</p>
                  </td>
                  <td className="p-4 text-slate-400">{inq.date}</td>
                  <td className="p-4">
                    <select
                      value={inq.status}
                      onChange={(e) => handleUpdateStatus(inq.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border focus:outline-none ${
                        inq.status === "new"
                          ? "bg-amber-950 text-amber-400 border-amber-800"
                          : inq.status === "contacted"
                          ? "bg-sky-950 text-sky-400 border-sky-800"
                          : "bg-emerald-950 text-emerald-400 border-emerald-800"
                      }`}
                    >
                      <option value="new">NEW</option>
                      <option value="contacted">CONTACTED</option>
                      <option value="resolved">RESOLVED</option>
                    </select>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedInquiry(inq)}
                      className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(inq.id)}
                      className="p-1.5 text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-900/60 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-6 border border-slate-800 relative">
            <button
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 border-b border-slate-800 pb-4">
              <span className="text-[10px] font-bold uppercase text-cyan-400 tracking-wider">
                Inquiry Details ({selectedInquiry.date})
              </span>
              <h3 className="text-xl font-bold font-serif text-white">{selectedInquiry.name}</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href={`mailto:${selectedInquiry.email}`} className="hover:underline">
                  {selectedInquiry.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-cyan-400" />
                <a href={`tel:${selectedInquiry.phone}`} className="hover:underline">
                  {selectedInquiry.phone}
                </a>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-slate-200 space-y-2 mt-2">
                <span className="text-[11px] font-semibold text-slate-400 block">Message Body:</span>
                <p className="leading-relaxed whitespace-pre-line">{selectedInquiry.message}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={() => handleDelete(selectedInquiry.id)}
                className="px-3.5 py-2 bg-red-950 text-red-400 border border-red-800 text-xs font-semibold rounded-xl"
              >
                Delete Inquiry
              </button>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-2 bg-bharti-600 text-white text-xs font-semibold rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
