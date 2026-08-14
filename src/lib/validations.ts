import { z } from "zod";

// Admin Login Schema (Strict Password Rule Enforcement)
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

// Helper validation for images/URLs allowing both absolute HTTP(S) URLs and local upload paths (/uploads/...)
const imageOrPathSchema = z.string().optional().or(z.literal(""));
const urlOrPathSchema = z.string().min(1, "URL or file path is required");

// Blog Post Schema
export const blogSchema = z.object({
  title: z.string().min(3, "Title is required"),
  slug: z.string().optional(),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
  content: z.string().optional().default(""),
  coverImage: imageOrPathSchema,
  author: z.string().min(2, "Author is required"),
  specialty: z.string().min(2, "Specialty is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  linkType: z.enum(["article", "external", "pdf"]).optional().default("article"),
  externalUrl: imageOrPathSchema,
  pdfUrl: imageOrPathSchema,
  published: z.boolean().default(true),
  date: z.string().optional(),
});

// Video Post Schema
export const videoSchema = z.object({
  title: z.string().min(3, "Title is required"),
  videoUrl: urlOrPathSchema,
  thumbnail: imageOrPathSchema,
  duration: z.string().optional().default("15 mins"),
  speaker: z.string().min(2, "Speaker is required"),
  specialty: z.string().min(2, "Specialty is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  date: z.string().optional(),
});

// Research Paper Schema
export const researchSchema = z.object({
  title: z.string().min(3, "Title is required"),
  journal: z.string().min(2, "Journal name is required"),
  year: z.string().min(4, "Publication year is required"),
  link: imageOrPathSchema,
  summary: z.string().min(10, "Summary is required"),
  specialty: z.string().min(2, "Specialty is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  authors: z.string().min(2, "Author(s) required"),
});

// Tag / Specialty Schema
export const tagSchema = z.object({
  name: z.string().min(2, "Tag name is required"),
  type: z.enum(["specialty", "tag"]),
  color: z.string().optional().default("blue"),
});

// Public Contact Form Schema
export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(8, "Phone number must be at least 8 digits"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
