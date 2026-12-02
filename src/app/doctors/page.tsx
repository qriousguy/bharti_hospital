import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Stethoscope, Award, BookOpen, GraduationCap, Users } from "lucide-react";

export const metadata = {
  title: "Our Medical Specialists & Founders — Bharti Hospital Karnal",
  description:
    "Meet Dr. Sanjay Kalra (DM Endocrinology AIIMS) and Dr. Bharti Kalra (MD Gynaecology), founders of Bharti Hospital Karnal and world-renowned pioneers in endocrinology and women's health.",
};

export default function DoctorsIndexPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-bharti-500 selection:text-white">
      <Header />

      <main className="flex-1 pb-24">
        {/* Hero Section */}
        <div className="bg-white border-b border-slate-200 py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-bharti-50 text-bharti-800 border border-bharti-200 rounded-full text-xs font-bold uppercase tracking-wider">
              <Stethoscope className="w-3.5 h-3.5 text-bharti-700" />
              <span>Medical Leadership & Faculty</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-sans text-bharti-950 tracking-tight">
              Our Medical Founders & Specialists
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Dedicated to evidence-based medicine, compassionate patient care, groundbreaking clinical research, and medical education in Karnal, Haryana.
            </p>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dr. Sanjay Kalra */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between hover:border-bharti-300 transition-all">
              <div className="space-y-5">
                <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src="/dr_sanjay_kalra.jpg"
                    alt="Dr. Sanjay Kalra"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="space-y-2">
                  <span className="px-2.5 py-1 bg-bharti-50 text-bharti-900 border border-bharti-200 rounded text-xs font-bold uppercase tracking-wider">
                    Department of Endocrinology
                  </span>
                  <h2 className="text-2xl font-bold font-sans text-bharti-950">Dr. Sanjay Kalra</h2>
                  <p className="text-xs font-bold text-slate-500">
                    DM Endocrinology (AIIMS) • MD Medicine (MDU) • FRCP (Edinburgh)
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    Leading Endocrinologist, President of SAFES, author of 1,000+ PubMed publications, and global pioneer in Psychoneuroendocrinology.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/doctors/dr-sanjay-kalra"
                  className="w-full py-3 bg-bharti-900 hover:bg-bharti-800 text-white rounded-xl text-xs font-semibold transition-colors shadow-xs flex items-center justify-center gap-2"
                >
                  <span>View Full Biography & Achievements</span>
                  <ArrowRight className="w-4 h-4 text-cyan-300" />
                </Link>
              </div>
            </div>

            {/* Dr. Bharti Kalra */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between hover:border-rose-300 transition-all">
              <div className="space-y-5">
                <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src="/dr_bharti_kalra.jpg"
                    alt="Dr. Bharti Kalra"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="space-y-2">
                  <span className="px-2.5 py-1 bg-rose-50 text-rose-900 border border-rose-200 rounded text-xs font-bold uppercase tracking-wider">
                    Department of Obstetrics & Gynaecology
                  </span>
                  <h2 className="text-2xl font-bold font-sans text-bharti-950">Dr. Bharti Kalra</h2>
                  <p className="text-xs font-bold text-slate-500">
                    MD / DNB (Gynaecology & Obstetrics) • Maternal-Fetal Specialist
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    Pioneer in Gestational Diabetes Mellitus (GDM), high-risk pregnancy care, PCOS management, and former President of KOGS.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/doctors/dr-bharti-kalra"
                  className="w-full py-3 bg-bharti-900 hover:bg-bharti-800 text-white rounded-xl text-xs font-semibold transition-colors shadow-xs flex items-center justify-center gap-2"
                >
                  <span>View Full Biography & Achievements</span>
                  <ArrowRight className="w-4 h-4 text-cyan-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
