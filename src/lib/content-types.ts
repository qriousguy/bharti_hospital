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