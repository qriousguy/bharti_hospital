"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ResearchSection from "@/components/ResearchSection";
import FoundersSection from "@/components/FoundersSection";
import TalksSection from "@/components/TalksSection";
import BlogsSection from "@/components/BlogsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import type {
  BlogPost,
  DoctorProfile,
  ResearchPaperItem,
  VideoItem,
} from "@/lib/content-types";

interface HomeClientProps {
  blogs: BlogPost[];
  doctors: DoctorProfile[];
  research: ResearchPaperItem[];
  videos: VideoItem[];
}

export default function HomeClient({
  blogs,
  doctors,
  research,
  videos,
}: HomeClientProps) {
  const [authorFilter, setAuthorFilter] = useState<string | null>(null);

  const handleFilterAuthor = (author: string) => {
    setAuthorFilter(author);
    const element = document.getElementById("blogs");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-bharti-500 selection:text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <ResearchSection papers={research} />
        <FoundersSection doctors={doctors} onFilterAuthor={handleFilterAuthor} />
        <TalksSection videos={videos} />
        <BlogsSection blogs={blogs} authorFilter={authorFilter} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
