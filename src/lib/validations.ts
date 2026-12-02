import { z } from "zod";
import { sanitizeTextInput, sanitizePhone } from "./security";

// Detects structural SQL attack patterns (e.g. '; DROP TABLE', "' UNION SELECT", "1' OR '1'='1")
// without blocking natural English words like "update", "select", or "insert".
const structuralSqlAttackRegex = /(;\s*(DROP|DELETE|ALTER|TRUNCATE)\s+TABLE|'\s*OR\s*'1'\s*=\s*'1|'\s*UNION\s+SELECT|;\s*EXEC\s+|;\s*UPDATE\s+\w+\s+SET)/i;

// Admin Login Schema (Strict Password Rule Enforcement)
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Invalid email address format")
    .max(100, "Email length exceeds 100 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(100, "Password length exceeds maximum limit")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

// Helper validation for images/URLs allowing both absolute HTTP(S) URLs and local upload paths (/uploads/...)
const imageOrPathSchema = z.string().max(500, "URL length limit exceeded").optional().or(z.literal(""));
const urlOrPathSchema = z.string().min(1, "URL or file path is required").max(500, "URL length limit exceeded");

// Blog Post Schema
export const blogSchema = z.object({
  title: z
    .string()
    .min(3, "Title is required")
    .max(200, "Title cannot exceed 200 characters")
    .transform((val) => sanitizeTextInput(val, 200)),
  slug: z.string().optional(),
  excerpt: z
    .string()
    .min(10, "Excerpt must be at least 10 characters")
    .max(500, "Excerpt cannot exceed 500 characters")
    .transform((val) => sanitizeTextInput(val, 500)),
  content: z.string().optional().default(""),
  coverImage: imageOrPathSchema,
  author: z
    .string()
    .min(2, "Author is required")
    .max(100, "Author name cannot exceed 100 characters")
    .transform((val) => sanitizeTextInput(val, 100)),
  specialty: z
    .string()
    .min(2, "Specialty is required")
    .max(100, "Specialty cannot exceed 100 characters")
    .transform((val) => sanitizeTextInput(val, 100)),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  linkType: z.enum(["article", "external", "pdf"]).optional().default("article"),
  externalUrl: imageOrPathSchema,
  pdfUrl: imageOrPathSchema,
  published: z.boolean().default(true),
  date: z.string().optional(),
});

// Video Post Schema
export const videoSchema = z.object({
  title: z
    .string()
    .min(3, "Title is required")
    .max(200, "Title cannot exceed 200 characters")
    .transform((val) => sanitizeTextInput(val, 200)),
  videoUrl: urlOrPathSchema,
  thumbnail: imageOrPathSchema,
  duration: z.string().optional().default("15 mins"),
  speaker: z
    .string()
    .min(2, "Speaker is required")
    .max(100, "Speaker name cannot exceed 100 characters")
    .transform((val) => sanitizeTextInput(val, 100)),
  specialty: z.string().min(2, "Specialty is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  date: z.string().optional(),
});

// Research Paper Schema
export const researchSchema = z.object({
  title: z
    .string()
    .min(3, "Title is required")
    .max(300, "Title cannot exceed 300 characters")
    .transform((val) => sanitizeTextInput(val, 300)),
  journal: z
    .string()
    .min(2, "Journal name is required")
    .max(150, "Journal name limit exceeded")
    .transform((val) => sanitizeTextInput(val, 150)),
  year: z.string().min(4, "Publication year is required").max(10),
  link: imageOrPathSchema,
  summary: z
    .string()
    .min(10, "Summary is required")
    .max(2000, "Summary limit exceeded")
    .transform((val) => sanitizeTextInput(val, 2000)),
  specialty: z.string().min(2, "Specialty is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  authors: z
    .string()
    .min(2, "Author(s) required")
    .max(200, "Authors string limit exceeded")
    .transform((val) => sanitizeTextInput(val, 200)),
});

// Tag / Specialty Schema
export const tagSchema = z.object({
  name: z
    .string()
    .min(2, "Tag name is required")
    .max(80, "Tag name limit exceeded")
    .transform((val) => sanitizeTextInput(val, 80)),
  type: z.enum(["specialty", "tag"]),
  color: z.string().optional().default("blue"),
});

// Public Contact Form Schema (SQL Injection & XSS Guarded without false positives for English words)
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name cannot exceed 100 characters")
    .refine((val) => !structuralSqlAttackRegex.test(val), {
      message: "Security Notice: Name contains restricted SQL command attack patterns.",
    })
    .transform((val) => sanitizeTextInput(val, 100)),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address")
    .max(100, "Email cannot exceed 100 characters"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number must be at least 7 digits")
    .max(20, "Phone number cannot exceed 20 digits")
    .regex(/^[0-9+\s()-]+$/, "Phone number contains invalid characters")
    .transform((val) => sanitizePhone(val)),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message cannot exceed 2,000 characters")
    .refine((val) => !structuralSqlAttackRegex.test(val), {
      message: "Security Notice: Message contains restricted SQL command attack patterns.",
    })
    .transform((val) => sanitizeTextInput(val, 2000)),
});
