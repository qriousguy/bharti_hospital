import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  contentHtml: string;
  coverImage: string;
  author: string;
  specialty: string;
  tags: string[];
  linkType: "article" | "external" | "pdf" | string;
  externalUrl: string;
  externalLink: string;
  pdfUrl: string;
  published: boolean;
  date: string;
  createdAt: string;
}

export interface DoctorProfile {
  id: string;
  slug: string;
  name: string;
  title: string;
  designation: string;
  degrees: string;
  tagline: string;
  specialty: string;
  photo: string;
  summary: string;
  shortBio: string;
  fullBio: string;
  experienceYears: string;
  publicationsCount: string;
  citationsCount: string;
  booksCount: string;
  qualifications: string;
  positions: string;
  concepts: string;
  awards: string;
}

export interface VideoItem {
  id: string;
  title: string;
  url: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  speaker: string;
  specialty: string;
  tags: string[];
  date: string;
  createdAt: string;
}

export interface ResearchPaperItem {
  id: string;
  title: string;
  journal: string;
  year: string;
  link: string;
  pdfUrl: string;
  summary: string;
  specialty: string;
  tags: string[];
  authors: string;
  createdAt: string;
}

export interface TagItem {
  id: string;
  name: string;
  category: string;
  type: "specialty" | "tag" | string;
  color: string;
}

function normalizeTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeDate(raw: unknown): string {
  if (!raw) return "";
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  return String(raw);
}

function safeReadDir(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath);
}

function parseBlogFile(filePath: string, fileName: string): BlogPost {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const slugFromFile = fileName.replace(/\.md$/i, "");
  const trimmedBody = content.trim();
  const contentHtml = marked.parse(trimmedBody, { async: false }) as string;
  const tags = normalizeTags(data.tags);
  const externalLink = String(data.externalLink || data.externalUrl || "");
  const pdfUrl = String(data.pdfUrl || "");
  const linkType = String(
    data.linkType ||
      (externalLink ? "external" : pdfUrl ? "pdf" : "article")
  );
  const dateStr = normalizeDate(data.date);

  return {
    id: String(data.id || slugFromFile),
    title: String(data.title || ""),
    slug: String(data.slug || slugFromFile),
    excerpt: String(data.excerpt || ""),
    content: trimmedBody,
    contentHtml,
    coverImage: String(data.coverImage || ""),
    author: String(data.author || "Bharti Hospital"),
    specialty: String(data.specialty || tags[0] || "Clinical Insights"),
    tags,
    linkType,
    externalUrl: externalLink,
    externalLink,
    pdfUrl,
    published: data.published !== false,
    date: dateStr,
    createdAt: normalizeDate(data.createdAt) || dateStr,
  };
}

export function getBlogs(options?: { includeDrafts?: boolean }): BlogPost[] {
  const blogsDir = path.join(CONTENT_DIR, "blogs");
  const files = safeReadDir(blogsDir).filter((f) => f.endsWith(".md"));

  const blogs = files
    .map((file) => parseBlogFile(path.join(blogsDir, file), file))
    .filter((b) => (options?.includeDrafts ? true : b.published));

  return blogs.sort((a, b) => {
    const timeA = Date.parse(a.date || a.createdAt) || 0;
    const timeB = Date.parse(b.date || b.createdAt) || 0;
    return timeB - timeA;
  });
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const blogs = getBlogs({ includeDrafts: true });
  return blogs.find((b) => b.slug === slug) ?? null;
}

export function getDoctors(): DoctorProfile[] {
  const doctorsDir = path.join(CONTENT_DIR, "doctors");
  const files = safeReadDir(doctorsDir).filter((f) => f.endsWith(".json"));

  const doctors = files.map((file) => {
    const raw = fs.readFileSync(path.join(doctorsDir, file), "utf8");
    const data = JSON.parse(raw) as Record<string, unknown>;
    const slugFromFile = file.replace(/\.json$/i, "");
    const designation = String(data.designation || data.title || "");
    const specialty = String(data.specialty || data.tagline || "");
    const shortBio = String(data.shortBio || data.summary || "");
    const fullBio = String(data.fullBio || shortBio);
    const qualifications = Array.isArray(data.qualifications)
      ? data.qualifications.map(String).join("\n")
      : String(data.qualifications || "");

    return {
      id: String(data.id || slugFromFile),
      slug: String(data.slug || slugFromFile),
      name: String(data.name || ""),
      title: designation,
      designation,
      degrees: String(data.degrees || specialty),
      tagline: specialty,
      specialty,
      photo: String(data.photo || ""),
      summary: shortBio,
      shortBio,
      fullBio,
      experienceYears: String(data.experienceYears || ""),
      publicationsCount: String(data.publicationsCount || ""),
      citationsCount: String(data.citationsCount || ""),
      booksCount: String(data.booksCount || ""),
      qualifications,
      positions: Array.isArray(data.positions)
        ? data.positions.map(String).join("\n")
        : String(data.positions || ""),
      concepts: Array.isArray(data.concepts)
        ? data.concepts.map(String).join("\n")
        : String(data.concepts || ""),
      awards: Array.isArray(data.awards)
        ? data.awards.map(String).join("\n")
        : String(data.awards || ""),
    };
  });

  const order = ["dr-sanjay-kalra", "dr-bharti-kalra"];
  return doctors.sort((a, b) => {
    const idxA = order.indexOf(a.slug);
    const idxB = order.indexOf(b.slug);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.name.localeCompare(b.name);
  });
}

export function getDoctorBySlug(slug: string): DoctorProfile | null {
  const doctors = getDoctors();
  return doctors.find((d) => d.slug === slug) ?? null;
}

export function getVideos(): VideoItem[] {
  const videosDir = path.join(CONTENT_DIR, "videos");
  const files = safeReadDir(videosDir).filter((f) => f.endsWith(".json"));

  const videos = files.map((file) => {
    const raw = fs.readFileSync(path.join(videosDir, file), "utf8");
    const data = JSON.parse(raw) as Record<string, unknown>;
    const idFromFile = file.replace(/\.json$/i, "");
    const videoUrl = String(data.url || data.videoUrl || "");
    const dateStr = normalizeDate(data.date);
    return {
      id: String(data.id || idFromFile),
      title: String(data.title || ""),
      url: videoUrl,
      videoUrl,
      thumbnail: String(data.thumbnail || ""),
      duration: String(data.duration || "CME Talk"),
      speaker: String(data.speaker || ""),
      specialty: String(data.specialty || ""),
      tags: normalizeTags(data.tags),
      date: dateStr,
      createdAt: normalizeDate(data.createdAt) || dateStr,
    };
  });

  return videos.sort((a, b) => {
    const timeA = Date.parse(a.date || a.createdAt) || 0;
    const timeB = Date.parse(b.date || b.createdAt) || 0;
    return timeB - timeA;
  });
}

export function getResearchPapers(): ResearchPaperItem[] {
  const researchDir = path.join(CONTENT_DIR, "research");
  const files = safeReadDir(researchDir).filter((f) => f.endsWith(".json"));

  const papers = files.map((file) => {
    const raw = fs.readFileSync(path.join(researchDir, file), "utf8");
    const data = JSON.parse(raw) as Record<string, unknown>;
    const idFromFile = file.replace(/\.json$/i, "");
    const tags = normalizeTags(data.tags);
    return {
      id: String(data.id || idFromFile),
      title: String(data.title || ""),
      journal: String(data.journal || ""),
      year: String(data.year ?? ""),
      link: String(data.link || data.pdfUrl || "#"),
      pdfUrl: String(data.pdfUrl || ""),
      summary: String(data.summary || ""),
      specialty: String(data.specialty || tags[0] || "Clinical Research"),
      tags,
      authors: String(data.authors || ""),
      createdAt: normalizeDate(data.createdAt),
    };
  });

  return papers.sort((a, b) => {
    const yearDiff = (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0);
    if (yearDiff !== 0) return yearDiff;
    return a.id.localeCompare(b.id);
  });
}

export function getTags(): TagItem[] {
  const tagsPath = path.join(CONTENT_DIR, "tags.json");
  if (!fs.existsSync(tagsPath)) return [];
  const raw = fs.readFileSync(tagsPath, "utf8");
  const parsed = JSON.parse(raw) as { tags?: Record<string, unknown>[] } | Record<string, unknown>[];
  const list = Array.isArray(parsed) ? parsed : parsed.tags || [];
  return list.map((item, idx) => {
    const category = String(item.category || item.type || "tag");
    return {
      id: String(item.id || `tag_${idx + 1}`),
      name: String(item.name || ""),
      category,
      type: category,
      color: String(item.color || "blue"),
    };
  });
}
