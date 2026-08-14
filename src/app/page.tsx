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

export default function HomePage() {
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
        <ResearchSection />
        <FoundersSection onFilterAuthor={handleFilterAuthor} />
        <TalksSection />
        <BlogsSection authorFilter={authorFilter} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
