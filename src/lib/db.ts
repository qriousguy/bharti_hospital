import { prisma } from "./prisma";

export { prisma };

export async function getBlogs(params?: { query?: string; tag?: string; specialty?: string; author?: string }) {
  const where: any = { published: true };

  if (params?.specialty) {
    where.specialty = { equals: params.specialty };
  }

  if (params?.author) {
    where.author = { contains: params.author };
  }

  if (params?.tag) {
    where.tags = { contains: params.tag };
  }

  if (params?.query) {
    where.OR = [
      { title: { contains: params.query } },
      { excerpt: { contains: params.query } },
      { content: { contains: params.query } },
      { tags: { contains: params.query } },
    ];
  }

  const blogs = await prisma.blog.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return blogs.map((b) => ({
    ...b,
    tags: b.tags ? b.tags.split(",").map((t) => t.trim()) : [],
  }));
}

export async function getVideos(params?: { query?: string; tag?: string; specialty?: string }) {
  const where: any = {};

  if (params?.specialty) {
    where.specialty = { equals: params.specialty };
  }

  if (params?.tag) {
    where.tags = { contains: params.tag };
  }

  if (params?.query) {
    where.OR = [
      { title: { contains: params.query } },
      { speaker: { contains: params.query } },
      { tags: { contains: params.query } },
    ];
  }

  const videos = await prisma.video.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return videos.map((v) => ({
    ...v,
    tags: v.tags ? v.tags.split(",").map((t) => t.trim()) : [],
  }));
}

export async function getResearchPapers(params?: { query?: string; journal?: string; year?: string; tag?: string }) {
  const where: any = {};

  if (params?.journal) {
    where.journal = { contains: params.journal };
  }

  if (params?.year) {
    where.year = { contains: params.year };
  }

  if (params?.tag) {
    where.tags = { contains: params.tag };
  }

  if (params?.query) {
    where.OR = [
      { title: { contains: params.query } },
      { journal: { contains: params.query } },
      { summary: { contains: params.query } },
      { tags: { contains: params.query } },
    ];
  }

  const papers = await prisma.researchPaper.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return papers.map((p) => ({
    ...p,
    tags: p.tags ? p.tags.split(",").map((t) => t.trim()) : [],
  }));
}
