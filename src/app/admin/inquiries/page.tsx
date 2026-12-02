"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Trash2, Mail, Phone, Eye, X } from "lucide-react";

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
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold font-serif text-slate-900 tracking-tight">
            Patient Inquiries Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            View and respond to inquiries submitted by patients on the website.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 text-xs">
          {["all", "new", "contacted", "resolved"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3.5 py-2 rounded-xl font-semibold capitalize transition-all ${
                filter === s
                  ? "bg-bharti-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Patient Name</th>
                <th className="p-4">Contact Details</th>
                <th className="p-4">Message Snippet</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 italic">
                    No patient inquiries found in this view.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-bold text-slate-900">{inq.name}</td>
                    <td className="p-4 space-y-0.5">
                      <p className="text-slate-800 font-semibold">{inq.email}</p>
                      <p className="text-[11px] text-slate-500 font-mono">{inq.phone}</p>
                    </td>
                    <td className="p-4 max-w-xs">
                      <p className="text-slate-600 line-clamp-2">{inq.message}</p>
                    </td>
                    <td className="p-4 text-slate-500 font-medium">{inq.date}</td>
                    <td className="p-4">
                      <select
                        value={inq.status}
                        onChange={(e) => handleUpdateStatus(inq.id, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border focus:outline-none cursor-pointer ${
                          inq.status === "new"
                            ? "bg-amber-100 text-amber-800 border-amber-300"
                            : inq.status === "contacted"
                            ? "bg-cyan-100 text-cyan-800 border-cyan-300"
                            : "bg-emerald-100 text-emerald-800 border-emerald-300"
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
                        className="p-2 text-slate-600 hover:text-bharti-800 bg-slate-100 hover:bg-bharti-50 rounded-xl transition-colors"
                        title="View Full Message"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(inq.id)}
                        className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors"
                        title="Delete Inquiry"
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

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200">
            <button
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 border-b border-slate-100 pb-4">
              <span className="text-[10px] font-bold uppercase text-bharti-700 tracking-wider">
                Inquiry Details ({selectedInquiry.date})
              </span>
              <h3 className="text-xl font-bold font-serif text-slate-900">{selectedInquiry.name}</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-4 h-4 text-bharti-600" />
                <a href={`mailto:${selectedInquiry.email}`} className="hover:underline font-semibold">
                  {selectedInquiry.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-bharti-600" />
                <a href={`tel:${selectedInquiry.phone}`} className="hover:underline font-semibold">
                  {selectedInquiry.phone}
                </a>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-800 space-y-2 mt-2">
                <span className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider">Message Body:</span>
                <p className="leading-relaxed whitespace-pre-line text-sm font-sans">{selectedInquiry.message}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => handleDelete(selectedInquiry.id)}
                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl transition-colors"
              >
                Delete Inquiry
              </button>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-5 py-2.5 bg-bharti-900 text-white font-semibold text-xs rounded-xl hover:bg-bharti-800 transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
