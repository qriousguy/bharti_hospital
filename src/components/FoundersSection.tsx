"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, UserCheck, Stethoscope } from "lucide-react";

interface DoctorBio {
  slug: string;
  name: string;
  title: string;
  degrees: string;
  photo: string;
  summary: string;
  tagline: string;
}

interface FoundersSectionProps {
  onFilterAuthor: (author: string) => void;
}

export default function FoundersSection({ onFilterAuthor }: FoundersSectionProps) {
  const [sanjayBio, setSanjayBio] = useState<DoctorBio>({
    slug: "dr-sanjay-kalra",
    name: "Dr. Sanjay Kalra",
    title: "Head, Department of Endocrinology",
    degrees: "DM Endocrinology (AIIMS New Delhi) • MD Medicine (MDU)",
    photo: "/dr_sanjay_kalra.jpg",
    summary: "Global leader in endocrinology and diabetes care, former President of SAFES & Endocrine Society of India, and author of 1,000+ PubMed publications.",
    tagline: "Global Pioneer in Endocrinology & Diabetes",
  });

  const [bhartiBio, setBhartiBio] = useState<DoctorBio>({
    slug: "dr-bharti-kalra",
    name: "Dr. Bharti Kalra",
    title: "Head, Department of Obstetrics & Gynaecology",
    degrees: "MD / DNB (Gynaecology & Obstetrics) • Maternal-Fetal Specialist",
    photo: "/dr_bharti_kalra.jpg",
    summary: "Pioneer in Gestational Diabetes Mellitus (GDM), high-risk pregnancy care, adolescent endocrinology, and former President of KOGS.",
    tagline: "Pioneer in Gestational Diabetes & Women's Health",
  });

  useEffect(() => {
    fetchDoctorBios();
  }, []);

  const fetchDoctorBios = async () => {
    try {
      const res = await fetch("/api/doctors");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const sanjay = json.data.find((d: DoctorBio) => d.slug === "dr-sanjay-kalra");
        const bharti = json.data.find((d: DoctorBio) => d.slug === "dr-bharti-kalra");
        if (sanjay) setSanjayBio(sanjay);
        if (bharti) setBhartiBio(bharti);
      }
    } catch {
      // Fallback to initial state
    }
  };

  return (
    <section id="founders" className="py-20 bg-white border-b border-slate-200 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-left space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-bharti-50 text-bharti-800 border border-bharti-200 rounded-full text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="w-3.5 h-3.5 text-bharti-700" />
            <span>Hospital Leadership & Visionaries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sans text-bharti-950 tracking-tight">
            About the Founders
          </h2>
          <p className="text-sm text-slate-600 max-w-xl">
            Pioneering clinical excellence, endocrinology research, and advanced maternal health care.
          </p>
        </div>

        {/* 2-Column Founder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Founder 1: Dr. Sanjay Kalra */}
          <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between hover:border-bharti-300 transition-all">
            <div className="space-y-4">
              <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-slate-200 shadow-sm border border-slate-200">
                <img
                  src={sanjayBio.photo}
                  alt={sanjayBio.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold font-sans text-bharti-950">
                  {sanjayBio.name}
                </h3>
                <p className="text-xs font-bold text-bharti-700 uppercase tracking-wider">
                  {sanjayBio.degrees} • {sanjayBio.title}
                </p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                  {sanjayBio.summary}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => onFilterAuthor(sanjayBio.name)}
                className="px-4 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white rounded-xl text-xs font-semibold transition-colors shadow-xs"
              >
                View Publications
              </button>

              <Link
                href={`/doctors/${sanjayBio.slug}`}
                className="px-4 py-2.5 bg-white hover:bg-bharti-50 text-bharti-900 border border-slate-300 hover:border-bharti-400 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-3.5 h-3.5 text-bharti-700" />
              </Link>
            </div>
          </div>

          {/* Founder 2: Dr. Bharti Kalra */}
          <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between hover:border-rose-300 transition-all">
            <div className="space-y-4">
              <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-slate-200 shadow-sm border border-slate-200">
                <img
                  src={bhartiBio.photo}
                  alt={bhartiBio.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold font-sans text-bharti-950">
                  {bhartiBio.name}
                </h3>
                <p className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                  {bhartiBio.degrees} • {bhartiBio.title}
                </p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                  {bhartiBio.summary}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => onFilterAuthor(bhartiBio.name)}
                className="px-4 py-2.5 bg-bharti-900 hover:bg-bharti-800 text-white rounded-xl text-xs font-semibold transition-colors shadow-xs"
              >
                View Publications
              </button>

              <Link
                href={`/doctors/${bhartiBio.slug}`}
                className="px-4 py-2.5 bg-white hover:bg-rose-50 text-rose-900 border border-slate-300 hover:border-rose-400 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-3.5 h-3.5 text-rose-700" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
