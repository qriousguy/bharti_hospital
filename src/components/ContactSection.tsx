"use client";

import React, { useState } from "react";
import { Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatusMessage({
        type: "error",
        text: "Contact form is not configured yet. Please call +91 92158 48555 directly.",
      });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Inquiry from ${formData.name} — Bharti Hospital`,
          from_name: "Bharti Hospital Website",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatusMessage({
          type: "success",
          text: "Thank you for contacting Bharti Hospital. Our team will reach out shortly.",
        });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Submission failed. Please check inputs.",
        });
      }
    } catch {
      setStatusMessage({ type: "error", text: "Network error. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-100 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side Info matching PDF layout */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-extrabold font-serif text-bharti-950 tracking-tight">
              Contact Us
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              We believe in clear communication and continuous care. Use the form below to connect with us.
            </p>

            <div className="space-y-4 pt-4">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-bharti-900 flex items-center justify-center text-cyan-400 shrink-0 shadow-md">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Phone Number</span>
                  <a href="tel:+919215848555" className="text-sm font-bold text-slate-900 hover:text-bharti-700">
                    +91 92158 48555
                  </a>
                </div>
              </div>

              {/* Location Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-bharti-900 flex items-center justify-center text-cyan-400 shrink-0 shadow-md">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Hospital Address</span>
                  <p className="text-xs text-slate-800 font-medium leading-relaxed max-w-xs">
                    Kunjpura Rd, Saini Colony, Wazir Chand Colony, Sector 12, Karnal, Haryana 132001
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Form matching PDF layout */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-6">
            {statusMessage && (
              <div
                className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                  statusMessage.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bharti-600 focus:bg-white transition-all"
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bharti-600 focus:bg-white transition-all"
                />
              </div>

              <div>
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bharti-600 focus:bg-white transition-all"
                />
              </div>

              <div>
                <textarea
                  rows={4}
                  required
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bharti-600 focus:bg-white transition-all"
                />
              </div>

              {/* Send Button matching PDF exact text */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-bharti-900 text-white text-sm font-semibold rounded-xl hover:bg-bharti-800 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
