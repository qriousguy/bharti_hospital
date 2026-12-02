import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  Calendar,
  Clock,
  FileText,
  Globe,
  Download,
  Stethoscope,
  BookOpen,
  Share2,
  CheckCircle2,
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await prisma.blog.findUnique({ where: { slug } });
  if (!blog) return { title: "Article Not Found - Bharti Hospital" };
  return {
    title: `${blog.title} — Bharti Hospital Clinical Insights`,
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
  const isDrBharti = blog.author.includes("Bharti");

  const authorPhoto = isDrSanjay
    ? "/dr_sanjay_kalra.jpg"
    : isDrBharti
    ? "/dr_bharti_kalra.jpg"
    : "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400";

  const authorTitle = isDrSanjay
    ? "Senior Consultant Endocrinologist & Researcher"
    : isDrBharti
    ? "Senior Consultant Gynaecologist & Obstetrician"
    : "Consultant Medical Practitioner";

  const tagsList = blog.tags ? blog.tags.split(",").map((t) => t.trim()) : [];

  // Estimate read time based on word count
  const wordCount = (blog.content || blog.excerpt || "").split(/\s+/).length;
  const readTimeMinutes = Math.max(2, Math.ceil(wordCount / 200));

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

      <main className="flex-1 pb-24">
        {/* Top Breadcrumb Navigation */}
        <div className="bg-white border-b border-slate-200 py-3 shadow-xs">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between text-xs">
            <Link
              href="/#blogs"
              className="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-bharti-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-bharti-700" />
              <span>Back to Clinical Insights</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-bharti-50 text-bharti-900 border border-bharti-200/80 rounded font-bold text-[11px]">
                {blog.specialty}
              </span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="text-slate-500 font-medium hidden sm:flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {readTimeMinutes} min read
              </span>
            </div>
          </div>
        </div>

        {/* Balanced Article Header Container */}
        <div className="bg-white border-b border-slate-200 py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Title, Metadata, Tags & Excerpt */}
              <div className={`${blog.coverImage ? "lg:col-span-7" : "lg:col-span-12"} space-y-4`}>
                <div className="flex flex-wrap items-center gap-2">
                  {tagsList.map((tag) => (
                    <Link
                      key={tag}
                      href={`/search?tag=${encodeURIComponent(tag)}`}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-bharti-50 text-slate-600 hover:text-bharti-800 rounded-md text-xs font-medium border border-slate-200 transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold font-sans text-bharti-950 tracking-tight leading-snug">
                  {blog.title}
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {blog.excerpt}
                </p>

                {/* Author Compact Profile Bar */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={authorPhoto}
                      alt={blog.author}
                      className="w-10 h-10 rounded-full object-cover border border-bharti-600 shadow-xs shrink-0"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 font-sans">{blog.author}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">{authorTitle}</p>
                    </div>
                  </div>

                  <div className="ml-auto flex items-center gap-2 text-slate-500 font-medium bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    <Calendar className="w-3.5 h-3.5 text-bharti-700" />
                    <span>{blog.date}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Balanced, Compact Cover Image Card */}
              {blog.coverImage && (
                <div className="lg:col-span-5 shrink-0">
                  <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden shadow-xs border border-slate-200 bg-slate-100">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Grid: Content (Left) + Sidebar (Right) */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Columns: Article Body & Format Notices */}
            <div className="lg:col-span-8 space-y-6">
              {/* Conditional PDF Attachment Notice Banner */}
              {blog.linkType === "pdf" && blog.pdfUrl && (
                <div className="p-5 bg-rose-50 border border-rose-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-rose-100 rounded-xl text-rose-700 shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider font-sans">
                        Attached PDF Document
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Download the official clinical paper PDF reference.
                      </p>
                    </div>
                  </div>
                  <a
                    href={blog.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white font-semibold text-xs rounded-xl flex items-center gap-2 shadow-xs shrink-0 justify-center transition-colors"
                  >
                    <Download className="w-4 h-4 text-rose-200" />
                    <span>Download PDF</span>
                  </a>
                </div>
              )}

              {/* Conditional External Link Notice Banner */}
              {blog.linkType === "external" && blog.externalUrl && (
                <div className="p-5 bg-cyan-50 border border-cyan-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-cyan-100 rounded-xl text-cyan-800 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider font-sans">
                        External Medical Paper
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Read full peer-reviewed paper on the original medical portal.
                      </p>
                    </div>
                  </div>
                  <a
                    href={blog.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-cyan-800 hover:bg-cyan-900 text-white font-semibold text-xs rounded-xl flex items-center gap-2 shadow-xs shrink-0 justify-center transition-colors"
                  >
                    <span>Open External Link</span>
                    <Globe className="w-4 h-4 text-cyan-200" />
                  </a>
                </div>
              )}

              {/* Article Content Card */}
              <article className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
                <div
                  className="prose prose-slate prose-base max-w-none leading-relaxed text-slate-800 font-sans"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
              </article>
            </div>

            {/* Right 4 Columns: Sticky Clinical Sidebar */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Author Bio Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                  <img
                    src={authorPhoto}
                    alt={blog.author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-bharti-600 shadow-xs shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm font-sans">{blog.author}</h3>
                    <p className="text-[11px] text-bharti-700 font-semibold">{authorTitle}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Pioneering evidence-based medicine, clinical research, endocrinology, and reproductive care at Bharti Hospital, Karnal.
                </p>

                <div className="pt-2 flex items-center gap-2 text-[11px] text-emerald-700 font-bold bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Verified Practitioner Insight</span>
                </div>
              </div>

              {/* Related Articles Card */}
              {relatedArticles.length > 0 && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Stethoscope className="w-4 h-4 text-bharti-700" />
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-sans">
                      Related Insights
                    </h3>
                  </div>

                  <div className="space-y-3">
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
                        className="p-3 bg-slate-50 hover:bg-bharti-50/50 rounded-xl border border-slate-200 hover:border-bharti-300 block transition-all group"
                      >
                        <span className="text-[10px] font-bold text-bharti-700 uppercase tracking-wider block mb-1">
                          {rel.specialty}
                        </span>
                        <h4 className="font-bold text-xs text-slate-900 group-hover:text-bharti-900 line-clamp-2 leading-snug">
                          {rel.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
