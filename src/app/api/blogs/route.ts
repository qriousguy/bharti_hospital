import { NextResponse } from "next/server";
import { prisma, getBlogs } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { blogSchema } from "@/lib/validations";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query") || undefined;
    const tag = searchParams.get("tag") || undefined;
    const specialty = searchParams.get("specialty") || undefined;
    const author = searchParams.get("author") || undefined;

    const blogs = await getBlogs({ query, tag, specialty, author });
    return NextResponse.json({ success: true, data: blogs });
  } catch {
    return NextResponse.json(
      { error: "Failed to retrieve blog posts." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rateLimit = checkRateLimit(`blog_post_${session.id}`, 10, 60 * 1000);
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: "Rate limit exceeded." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = blogSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid payload format.", details: result.error.format() },
        { status: 400 }
      );
    }

    const data = result.data;
    const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const blog = await prisma.blog.create({
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt,
        content: data.content || "",
        coverImage: data.coverImage || "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
        author: data.author,
        specialty: data.specialty,
        tags: Array.isArray(data.tags) ? data.tags.join(", ") : data.tags,
        linkType: data.linkType || "article",
        externalUrl: data.externalUrl || null,
        pdfUrl: data.pdfUrl || null,
        published: data.published ?? true,
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Blog post created successfully.",
        data: {
          ...blog,
          tags: blog.tags ? blog.tags.split(",").map((t) => t.trim()) : [],
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create blog post." },
      { status: 500 }
    );
  }
}
