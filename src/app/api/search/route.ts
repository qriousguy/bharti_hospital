import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sanitizeSearchQuery } from "@/lib/security";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawQuery = searchParams.get("q") || "";
    const rawCategory = searchParams.get("category") || "all";
    const rawTag = searchParams.get("tag") || "";
    const rawSpecialty = searchParams.get("specialty") || "";

    // Sanitize input strings to prevent SQL injection & wildcard exploits
    const searchTerm = sanitizeSearchQuery(rawQuery).toLowerCase();
    const tag = sanitizeSearchQuery(rawTag);
    const specialty = sanitizeSearchQuery(rawSpecialty);
    const category = ["all", "blogs", "videos", "research", "tags"].includes(rawCategory)
      ? rawCategory
      : "all";

    // 1. Search Blogs
    const blogWhere: any = { published: true };
    if (specialty) blogWhere.specialty = { equals: specialty };
    if (tag) blogWhere.tags = { contains: tag };
    if (searchTerm) {
      blogWhere.OR = [
        { title: { contains: searchTerm } },
        { excerpt: { contains: searchTerm } },
        { content: { contains: searchTerm } },
        { specialty: { contains: searchTerm } },
        { tags: { contains: searchTerm } },
        { author: { contains: searchTerm } },
      ];
    }

    const blogs =
      category === "all" || category === "blogs"
        ? await prisma.blog.findMany({ where: blogWhere, orderBy: { createdAt: "desc" } })
        : [];

    const formattedBlogs = blogs.map((b) => {
      let targetUrl = `/blogs/${b.slug}`;
      let targetType: "internal" | "external" | "pdf" = "internal";

      if (b.linkType === "external" && b.externalUrl) {
        targetUrl = b.externalUrl;
        targetType = "external";
      } else if (b.linkType === "pdf" && b.pdfUrl) {
        targetUrl = b.pdfUrl;
        targetType = "pdf";
      }

      return {
        id: b.id,
        entityType: "blog",
        title: b.title,
        excerpt: b.excerpt,
        specialty: b.specialty,
        tags: b.tags ? b.tags.split(",").map((t) => t.trim()) : [],
        author: b.author,
        date: b.date,
        coverImage: b.coverImage,
        linkType: b.linkType || "article",
        targetUrl,
        targetType,
      };
    });

    // 2. Search Videos
    const videoWhere: any = {};
    if (specialty) videoWhere.specialty = { equals: specialty };
    if (tag) videoWhere.tags = { contains: tag };
    if (searchTerm) {
      videoWhere.OR = [
        { title: { contains: searchTerm } },
        { speaker: { contains: searchTerm } },
        { specialty: { contains: searchTerm } },
        { tags: { contains: searchTerm } },
      ];
    }

    const videos =
      category === "all" || category === "videos"
        ? await prisma.video.findMany({ where: videoWhere, orderBy: { createdAt: "desc" } })
        : [];

    const formattedVideos = videos.map((v) => ({
      id: v.id,
      entityType: "video",
      title: v.title,
      excerpt: `Video Talk by ${v.speaker} (${v.duration})`,
      specialty: v.specialty,
      tags: v.tags ? v.tags.split(",").map((t) => t.trim()) : [],
      speaker: v.speaker,
      date: v.date,
      thumbnail: v.thumbnail,
      videoUrl: v.videoUrl,
      targetUrl: v.videoUrl,
      targetType: "external" as const,
    }));

    // 3. Search Research Papers
    const researchWhere: any = {};
    if (specialty) researchWhere.specialty = { equals: specialty };
    if (tag) researchWhere.tags = { contains: tag };
    if (searchTerm) {
      researchWhere.OR = [
        { title: { contains: searchTerm } },
        { journal: { contains: searchTerm } },
        { summary: { contains: searchTerm } },
        { authors: { contains: searchTerm } },
        { specialty: { contains: searchTerm } },
        { tags: { contains: searchTerm } },
      ];
    }

    const research =
      category === "all" || category === "research"
        ? await prisma.researchPaper.findMany({ where: researchWhere, orderBy: { createdAt: "desc" } })
        : [];

    const formattedResearch = research.map((r) => ({
      id: r.id,
      entityType: "research",
      title: r.title,
      excerpt: r.summary,
      specialty: r.specialty,
      tags: r.tags ? r.tags.split(",").map((t) => t.trim()) : [],
      journal: r.journal,
      authors: r.authors,
      year: r.year,
      targetUrl: r.link || "#",
      targetType: r.link && r.link !== "#" ? ("external" as const) : ("internal" as const),
    }));

    // 4. Search Tags & Specialties
    const tagWhere: any = {};
    if (searchTerm) {
      tagWhere.OR = [{ name: { contains: searchTerm } }, { type: { contains: searchTerm } }];
    }

    const tagItems =
      category === "all" || category === "tags"
        ? await prisma.tagItem.findMany({ where: tagWhere, orderBy: { name: "asc" } })
        : [];

    const formattedTags = tagItems.map((t) => ({
      id: t.id,
      entityType: "tag",
      name: t.name,
      type: t.type,
      color: t.color,
      targetUrl: `/search?tag=${encodeURIComponent(t.name)}`,
      targetType: "internal" as const,
    }));

    return NextResponse.json({
      success: true,
      query: searchTerm,
      totalCount:
        formattedBlogs.length +
        formattedVideos.length +
        formattedResearch.length +
        formattedTags.length,
      data: {
        blogs: formattedBlogs,
        videos: formattedVideos,
        research: formattedResearch,
        tags: formattedTags,
      },
    });
  } catch {
    return NextResponse.json({ error: "Search failed." }, { status: 500 });
  }
}
