"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BookOpen, Stethoscope, HeartHandshake, X } from "lucide-react";

interface FoundersSectionProps {
  onFilterAuthor: (author: string) => void;
}

export default function FoundersSection({ onFilterAuthor }: FoundersSectionProps) {
  const [activeBio, setActiveBio] = useState<string | null>(null);

  return (
    <section id="founders" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-left space-y-2">
          <h2 className="text-3xl font-extrabold font-serif text-bharti-950 tracking-tight">
            About the Founders
          </h2>
          <p className="text-sm text-slate-600 max-w-xl">
            Pioneering clinical excellence, endocrinology research, and advanced gynaecology care.
          </p>
        </div>

        {/* 2-Column Founder Cards matching PDF layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Founder 1: Dr. Sanjay Kalra */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="relative w-full h-80 rounded-xl overflow-hidden bg-slate-200 shadow-inner">
                <img
                  src="/dr_sanjay_kalra.jpg"
                  alt="Dr. Sanjay Kalra"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-serif text-bharti-950">
                  Dr. Sanjay Kalra
                </h3>
                <p className="text-sm font-semibold text-bharti-700 mt-0.5">
                  Endocrinologist
                </p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Leading Endocrinologist, international researcher, and educator with over 25 years of specialized clinical experience in diabetes, thyroid disorders, and metabolic medicine.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => onFilterAuthor("Dr. Sanjay Kalra")}
                className="px-5 py-2.5 bg-bharti-900 text-white rounded-lg text-xs font-semibold hover:bg-bharti-800 transition-colors shadow-md"
              >
                View all publications
              </button>
              <button
                onClick={() => setActiveBio("sanjay")}
                className="text-xs font-medium text-bharti-700 hover:underline"
              >
                Read Biography
              </button>
            </div>
          </div>

          {/* Founder 2: Dr. Bharti Kalra */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="relative w-full h-80 rounded-xl overflow-hidden bg-slate-200 shadow-inner">
                <img
                  src="/dr_bharti_kalra.jpg"
                  alt="Dr. Bharti Kalra"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-serif text-bharti-950">
                  Dr. Bharti Kalra
                </h3>
                <p className="text-sm font-semibold text-bharti-700 mt-0.5">
                  Gynaecologist & Obstetrician
                </p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Distinguished Obstetrician & Gynaecologist specializing in high-risk pregnancies, gestational diabetes management, PCOS therapies, and women’s reproductive health.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => onFilterAuthor("Dr. Bharti Kalra")}
                className="px-5 py-2.5 bg-bharti-900 text-white rounded-lg text-xs font-semibold hover:bg-bharti-800 transition-colors shadow-md"
              >
                View all publications
              </button>
              <button
                onClick={() => setActiveBio("bharti")}
                className="text-xs font-medium text-bharti-700 hover:underline"
              >
                Read Biography
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Biography Modal */}
      {activeBio && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setActiveBio(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            {activeBio === "sanjay" ? (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-serif text-bharti-950">Dr. Sanjay Kalra</h3>
                <p className="text-xs font-semibold text-bharti-700">Senior Consultant Endocrinologist</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Dr. Sanjay Kalra is a pioneer in evidence-based diabetes and endocrine care. He has authored hundreds of pubmed-indexed articles and speaks globally on clinical endocrinology. He advocates for empathetic, patient-centered care.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-serif text-bharti-950">Dr. Bharti Kalra</h3>
                <p className="text-xs font-semibold text-bharti-700">Senior Consultant Gynaecologist & Obstetrician</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Dr. Bharti Kalra brings compassionate, state-of-the-art care to women’s health. She specializes in maternal-fetal medicine, managing complex hormonal conditions during pregnancy, and advocating for preventive reproductive care.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
