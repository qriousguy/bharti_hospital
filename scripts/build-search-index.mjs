import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");
const OUTPUT_PATH = path.join(ROOT, "public", "search-index.json");

function normalizeTags(raw) {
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

function normalizeDate(raw) {
  if (!raw) return "";
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  return String(raw);
}

function readBlogs() {
  const dirPath = path.join(CONTENT_DIR, "blogs");
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dirPath, file), "utf8");
      const { data, content } = matter(raw);
      const slug = String(data.slug || file.replace(/\.md$/i, ""));
      const tags = normalizeTags(data.tags);
      const externalLink = String(data.externalLink || data.externalUrl || "");
      const pdfUrl = String(data.pdfUrl || "");
      const linkType = String(
        data.linkType ||
          (externalLink ? "external" : pdfUrl ? "pdf" : "article")
      );
      const dateStr = normalizeDate(data.date);
      return {
        id: String(data.id || slug),
        title: String(data.title || ""),
        slug,
        excerpt: String(data.excerpt || ""),
        content: content.trim(),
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
    })
    .filter((b) => b.published);
}

function readVideos() {
  const dirPath = path.join(CONTENT_DIR, "videos");
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const data = JSON.parse(fs.readFileSync(path.join(dirPath, file), "utf8"));
      const id = String(data.id || file.replace(/\.json$/i, ""));
      const videoUrl = String(data.url || data.videoUrl || "");
      return {
        id,
        title: String(data.title || ""),
        url: videoUrl,
        videoUrl,
        thumbnail: String(data.thumbnail || ""),
        duration: String(data.duration || "CME Talk"),
        speaker: String(data.speaker || ""),
        specialty: String(data.specialty || ""),
        tags: normalizeTags(data.tags),
        date: normalizeDate(data.date),
      };
    });
}

function readResearch() {
  const dirPath = path.join(CONTENT_DIR, "research");
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const data = JSON.parse(fs.readFileSync(path.join(dirPath, file), "utf8"));
      const id = String(data.id || file.replace(/\.json$/i, ""));
      const tags = normalizeTags(data.tags);
      return {
        id,
        title: String(data.title || ""),
        authors: String(data.authors || ""),
        journal: String(data.journal || ""),
        year: String(data.year ?? ""),
        link: String(data.link || data.pdfUrl || "#"),
        pdfUrl: String(data.pdfUrl || ""),
        summary: String(data.summary || ""),
        specialty: String(data.specialty || tags[0] || "Clinical Research"),
        tags,
      };
    });
}

function readTags() {
  const tagsPath = path.join(CONTENT_DIR, "tags.json");
  if (!fs.existsSync(tagsPath)) return [];
  const parsed = JSON.parse(fs.readFileSync(tagsPath, "utf8"));
  const list = Array.isArray(parsed) ? parsed : parsed.tags || [];
  return list.map((t, idx) => {
    const category = String(t.category || t.type || "tag");
    return {
      id: String(t.id || `tag_${idx + 1}`),
      name: String(t.name || ""),
      category,
      type: category,
    };
  });
}

const blogs = readBlogs();
const videos = readVideos();
const research = readResearch();
const tags = readTags();

const index = {
  generatedAt: new Date().toISOString(),
  blogs,
  videos,
  research,
  tags,
};

fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
fs.writeFileSync(OUTPUT_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");

console.log(
  `Built public/search-index.json (${blogs.length} blogs, ${videos.length} videos, ${research.length} research, ${tags.length} tags)`
);
