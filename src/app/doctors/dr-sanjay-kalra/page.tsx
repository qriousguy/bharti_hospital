import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Award,
  BookOpen,
  GraduationCap,
  Stethoscope,
  Globe,
  FileText,
  CheckCircle2,
  Calendar,
  Sparkles,
  Heart,
  ShieldCheck,
  Building,
  Users,
} from "lucide-react";

export const metadata = {
  title: "Dr. Sanjay Kalra — DM Endocrinology (AIIMS) | Bharti Hospital",
  description:
    "Biography and academic profile of Dr. Sanjay Kalra, DM Endocrinology (AIIMS), pioneer in endocrinology, diabetes care, and Founder of Bharti Hospital Karnal.",
};

export default async function DrSanjayKalraBioPage() {
  const bioDb = await prisma.doctorBio.findUnique({
    where: { slug: "dr-sanjay-kalra" },
  });

  const bio = {
    name: bioDb?.name || "Dr. Sanjay Kalra",
    title: bioDb?.title || "Head, Department of Endocrinology",
    degrees: bioDb?.degrees || "DM Endocrinology (AIIMS New Delhi) • MD Medicine (MDU) • FRCP (Edinburgh)",
    tagline: bioDb?.tagline || "Global Pioneer in Endocrinology & Diabetes",
    photo: bioDb?.photo || "/dr_sanjay_kalra.jpg",
    summary: bioDb?.summary || "Head of Endocrinology at Bharti Hospital, Karnal. Renowned clinician, international researcher with over 1,000 PubMed-indexed publications, and former President of the Endocrine Society of India and SAFES.",
    experienceYears: bioDb?.experienceYears || "25+ Yrs",
    publicationsCount: bioDb?.publicationsCount || "1,000+",
    citationsCount: bioDb?.citationsCount || "15,000+",
    booksCount: bioDb?.booksCount || "15+",
    qualifications: bioDb?.qualifications ? bioDb.qualifications.split("\n").filter(Boolean) : [
      "DM (Endocrinology) — All India Institute of Medical Sciences (AIIMS), New Delhi",
      "MD (General Medicine) — Maharshi Dayanand University (MDU), Rohtak",
      "MBBS — Maharshi Dayanand University (MDU), Rohtak",
      "Diploma in Rural Management — IGNOU",
    ],
    positions: bioDb?.positions ? bioDb.positions.split("\n").filter(Boolean) : [
      "Head, Department of Endocrinology — Bharti Hospital, Karnal, Haryana",
      "Officer & Executive Member — International Society of Endocrinology (ISE)",
      "Past President — South Asian Federation of Endocrine Societies (SAFES)",
      "Past President & Executive Member — Endocrine Society of India (ESI)",
    ],
    concepts: bioDb?.concepts ? bioDb.concepts.split("\n").filter(Boolean) : [
      "GlucoCoper — World's first validated psychological tool to measure coping mechanisms in patients with diabetes.",
      "Glucokathexis & Lipokathexis — Pioneering physiological frameworks explaining cellular energy retention.",
      "Glucocrinology & Ipocrinology — Integrated medical sub-specialties linking glucose metabolism with broader endocrine functions.",
    ],
    awards: bioDb?.awards ? bioDb.awards.split("\n").filter(Boolean) : [
      "DAWN Award for Excellence in Diabetes Care & Patient Education",
      "AV Gandhi Award for Excellence in Endocrinology",
      "Fellow of the Royal College of Physicians (FRCP), Edinburgh",
    ],
  };

  const stats = [
    { label: "Clinical Experience", value: bio.experienceYears, icon: Stethoscope, sub: "Endocrinology & Diabetes" },
    { label: "PubMed Publications", value: bio.publicationsCount, icon: FileText, sub: "Indexed Peer-Reviewed Papers" },
    { label: "Global Citations", value: bio.citationsCount, icon: Globe, sub: "International Research Impact" },
    { label: "Books Authored", value: bio.booksCount, icon: BookOpen, sub: "Medical Textbooks & Volumes" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-bharti-500 selection:text-white">
      <Header />

      <main className="flex-1 pb-24">
        {/* Top Hero Banner */}
        <div className="bg-gradient-to-b from-bharti-950 via-bharti-900 to-slate-900 text-white pt-12 pb-20 relative overflow-hidden border-b border-bharti-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Doctor Photo */}
              <div className="lg:col-span-4 flex justify-center lg:justify-start">
                <div className="relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-400 to-bharti-400 rounded-3xl blur-md opacity-50 group-hover:opacity-80 transition duration-500" />
                  <img
                    src={bio.photo}
                    alt={bio.name}
                    className="relative w-64 h-80 sm:w-72 sm:h-96 object-cover rounded-3xl shadow-2xl border-2 border-white/20"
                  />
                </div>
              </div>

              {/* Doctor Details */}
              <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/80 text-cyan-300 border border-cyan-700/50 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{bio.tagline}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold font-sans text-white tracking-tight leading-tight">
                  {bio.name}
                </h1>

                <p className="text-sm sm:text-base text-cyan-200 font-medium">
                  {bio.degrees}
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl">
                  {bio.summary}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/search?q=Sanjay+Kalra"
                    className="px-6 py-3 bg-bharti-600 hover:bg-bharti-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-cyan-300" />
                    <span>View Research Papers & Publications</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-bharti-300 transition-all"
                >
                  <div className="p-3 bg-bharti-50 text-bharti-700 rounded-xl shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans">{item.value}</div>
                    <div className="text-xs font-bold text-slate-700">{item.label}</div>
                    <div className="text-[10px] text-slate-400 font-medium">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Content Section: 2 Columns */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 space-y-12">
          {/* Executive Overview */}
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Building className="w-5 h-5 text-bharti-700" />
              <h2 className="text-xl font-bold font-sans text-bharti-950">Biography & Executive Summary</h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              {bio.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Concepts & Awards */}
            <div className="lg:col-span-7 space-y-8">
              {/* Pioneering Concepts Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Globe className="w-5 h-5 text-bharti-700" />
                  <h2 className="text-lg font-bold font-sans text-slate-900">Pioneering Scientific Concepts</h2>
                </div>

                <div className="space-y-4">
                  {bio.concepts.map((c, i) => (
                    <div key={i} className="p-4 bg-bharti-50/40 rounded-2xl border border-bharti-200/80 space-y-1">
                      <p className="text-xs text-slate-800 leading-relaxed font-medium">{c}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Honors & Awards Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Award className="w-5 h-5 text-bharti-700" />
                  <h2 className="text-lg font-bold font-sans text-slate-900">Honors, Fellowships & Awards</h2>
                </div>

                <div className="space-y-3">
                  {bio.awards.map((award, i) => (
                    <div key={i} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                      <Award className="w-4 h-4 text-amber-600 shrink-0" />
                      <span className="text-xs text-slate-800 font-medium leading-tight">{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Education & Positions */}
            <div className="lg:col-span-5 space-y-8">
              {/* Education Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <GraduationCap className="w-5 h-5 text-bharti-700" />
                  <h2 className="text-lg font-bold font-sans text-slate-900">Academic Qualifications</h2>
                </div>

                <div className="space-y-4">
                  {bio.qualifications.map((q, i) => (
                    <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-bharti-600 shrink-0 mt-0.5" />
                      <p className="text-xs font-bold text-slate-900 font-sans">{q}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership Roles Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Users className="w-5 h-5 text-bharti-700" />
                  <h2 className="text-lg font-bold font-sans text-slate-900">Leadership & Hospital Roles</h2>
                </div>

                <div className="space-y-3">
                  {bio.positions.map((p, i) => (
                    <div key={i} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-xs font-sans">{p}</span>
                      <ShieldCheck className="w-4 h-4 text-bharti-600 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
