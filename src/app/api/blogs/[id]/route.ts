import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";
import { blogSchema } from "@/lib/validations";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const blog = await prisma.blog.findUnique({ where: { id } });

    if (!blog) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        ...blog,
        tags: blog.tags ? blog.tags.split(",").map((t) => t.trim()) : [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to retrieve blog post." }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const result = blogSchema.partial().safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid payload format." }, { status: 400 });
    }

    const data = result.data;
    const updateData: any = { ...data };

    if (Array.isArray(data.tags)) {
      updateData.tags = data.tags.join(", ");
    }

    const updatedBlog = await prisma.blog.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: {
        ...updatedBlog,
        tags: updatedBlog.tags ? updatedBlog.tags.split(",").map((t) => t.trim()) : [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to update blog post." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await prisma.blog.delete({ where: { id } });

    return NextResponse.json({ success: true, message: "Blog post deleted." });
  } catch {
    return NextResponse.json({ error: "Failed to delete blog post." }, { status: 500 });
  }
}
