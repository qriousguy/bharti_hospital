import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { UserCheck, Edit3, Award, BookOpen, Stethoscope, Sparkles, ExternalLink, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Founders & Doctor Bios — Executive CRM",
};

export default async function AdminDoctorsPage() {
  const doctors = await prisma.doctorBio.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-bharti-50 text-bharti-900 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <UserCheck className="w-3.5 h-3.5 text-bharti-700" />
            <span>Executive Profiles</span>
          </div>
          <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight">
            Founders & Doctor Bios Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Edit biography text, titles, academic credentials, research metrics, and clinical specializations for hospital founders.
          </p>
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="w-20 h-24 object-cover rounded-xl border border-slate-200 shadow-xs shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold font-sans text-slate-900">{doc.name}</h3>
                    <ShieldCheck className="w-4 h-4 text-bharti-700 shrink-0" />
                  </div>
                  <p className="text-xs font-semibold text-bharti-700">{doc.title}</p>
                  <p className="text-[11px] text-slate-500 font-medium">{doc.degrees}</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 bg-rose-50 text-rose-800 border border-rose-200/80 rounded-md text-[10px] font-bold">
                    {doc.tagline}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {doc.summary}
              </p>

              {/* Metrics Summary */}
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <div className="text-xs font-extrabold text-slate-900">{doc.experienceYears}</div>
                  <div className="text-[9px] text-slate-400 font-medium uppercase">Experience</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <div className="text-xs font-extrabold text-slate-900">{doc.publicationsCount}</div>
                  <div className="text-[9px] text-slate-400 font-medium uppercase">Papers</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <div className="text-xs font-extrabold text-slate-900">{doc.citationsCount}</div>
                  <div className="text-[9px] text-slate-400 font-medium uppercase">Citations</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <div className="text-xs font-extrabold text-slate-900">{doc.booksCount}</div>
                  <div className="text-[9px] text-slate-400 font-medium uppercase">Books</div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <Link
                href={`/admin/doctors/${doc.slug}/edit`}
                className="flex-1 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Edit3 className="w-4 h-4 text-cyan-300" />
                <span>Edit Full Biography & Details</span>
              </Link>

              <Link
                href={`/doctors/${doc.slug}`}
                target="_blank"
                className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors shrink-0"
                title="Preview Live Web Page"
              >
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
