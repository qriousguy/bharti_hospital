import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, User, Tag, FileText, Globe, Download, Share2, Stethoscope, ChevronRight } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await prisma.blog.findUnique({ where: { slug } });
  if (!blog) return { title: "Article Not Found - Bharti Hospital" };
  return {
    title: `${blog.title} — Bharti Hospital`,
    description: blog.excerpt,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await prisma.blog.findUnique({ where: { slug } });

  if (!blog || !blog.published) {
    notFound();
  }

  const isDrSanjay = blog.author.includes("Sanjay");
  const authorPhoto = isDrSanjay ? "/dr_sanjay_kalra.jpg" : "/dr_bharti_kalra.jpg";
  const authorTitle = isDrSanjay
    ? "Senior Consultant Endocrinologist & Researcher"
    : "Senior Consultant Gynaecologist & Obstetrician";

  const tagsList = blog.tags ? blog.tags.split(",").map((t) => t.trim()) : [];

  // Fetch related articles from same specialty
  const relatedArticles = await prisma.blog.findMany({
    where: {
      specialty: blog.specialty,
      id: { not: blog.id },
      published: true,
    },
    take: 3,
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-bharti-500 selection:text-white">
      <Header />

      <main className="flex-1 pb-20">
        {/* Top Breadcrumb & Navigation */}
        <div className="bg-slate-900 border-b border-slate-800 py-4 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between text-xs">
            <Link
              href="/#blogs"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Clinical Insights</span>
            </Link>

            <span className="px-2.5 py-1 bg-bharti-900 text-cyan-300 rounded font-semibold text-[11px]">
              {blog.specialty}
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-slate-900 text-white pt-8 pb-14 border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tagsList.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-md text-[11px] font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight leading-tight">
              {blog.title}
            </h1>

            {/* Excerpt */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {blog.excerpt}
            </p>

            {/* Author Profile Header Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-3">
                <img
                  src={authorPhoto}
                  alt={blog.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-bharti-500 shadow-md"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{blog.author}</h4>
                  <p className="text-xs text-slate-400">{authorTitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>{blog.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Article Container */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 space-y-8 relative z-10">
          {/* Cover Image Banner */}
          {blog.coverImage && (
            <div className="w-full h-80 sm:h-[450px] rounded-2xl overflow-hidden shadow-2xl bg-slate-200 border border-slate-200">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Conditional PDF Attachment / External URL Alert Banner */}
          {blog.linkType === "pdf" && blog.pdfUrl && (
            <div className="p-6 bg-rose-900/10 border border-rose-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-rose-100 rounded-xl text-rose-700 shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Attached PDF Clinical Document</h4>
                  <p className="text-xs text-slate-600">This article includes an official PDF attachment for detailed reference.</p>
                </div>
              </div>
              <a
                href={blog.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white font-semibold text-xs rounded-xl flex items-center gap-2 shadow-md shrink-0 justify-center"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Document</span>
              </a>
            </div>
          )}

          {blog.linkType === "external" && blog.externalUrl && (
            <div className="p-6 bg-cyan-900/10 border border-cyan-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyan-100 rounded-xl text-cyan-700 shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">External Medical Publication</h4>
                  <p className="text-xs text-slate-600">This paper is published on an external clinical portal.</p>
                </div>
              </div>
              <a
                href={blog.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-cyan-800 hover:bg-cyan-900 text-white font-semibold text-xs rounded-xl flex items-center gap-2 shadow-md shrink-0 justify-center"
              >
                <span>Visit External URL</span>
                <Globe className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Formatted Article Body */}
          <article className="bg-white p-6 sm:p-12 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div
              className="prose prose-slate prose-lg max-w-none leading-relaxed text-slate-800"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Author Footer Bio */}
            <div className="pt-8 border-t border-slate-200 mt-12 bg-slate-50 -mx-6 -mb-6 sm:-mx-12 sm:-mb-12 p-6 sm:p-8 rounded-b-2xl flex flex-col sm:flex-row items-center gap-6">
              <img
                src={authorPhoto}
                alt={blog.author}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md shrink-0"
              />
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="font-bold font-serif text-lg text-bharti-950">Written by {blog.author}</h3>
                <p className="text-xs text-bharti-700 font-semibold">{authorTitle}</p>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  Dedicated to advancing evidence-based care, clinical endocrinology, and comprehensive reproductive wellness at Bharti Hospital, Karnal.
                </p>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-bold font-serif text-bharti-950">Related Clinical Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={
                      rel.linkType === "external" && rel.externalUrl
                        ? rel.externalUrl
                        : rel.linkType === "pdf" && rel.pdfUrl
                        ? rel.pdfUrl
                        : `/blogs/${rel.slug}`
                    }
                    target={rel.linkType !== "article" ? "_blank" : "_self"}
                    className="bg-white p-4 rounded-xl border border-slate-200 hover:border-bharti-400 hover:shadow-md transition-all space-y-2 block"
                  >
                    <span className="text-[10px] font-bold text-bharti-700 uppercase tracking-wider block">
                      {rel.specialty}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 line-clamp-2">{rel.title}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
