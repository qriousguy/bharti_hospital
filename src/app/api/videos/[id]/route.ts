import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";
import { videoSchema } from "@/lib/validations";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const video = await prisma.video.findUnique({ where: { id } });

    if (!video) {
      return NextResponse.json({ error: "Video not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        ...video,
        tags: video.tags ? video.tags.split(",").map((t) => t.trim()) : [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to retrieve video." }, { status: 500 });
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
    const result = videoSchema.partial().safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid payload format." }, { status: 400 });
    }

    const data = result.data;
    const updateData: any = { ...data };

    if (Array.isArray(data.tags)) {
      updateData.tags = data.tags.join(", ");
    }

    const updatedVideo = await prisma.video.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: {
        ...updatedVideo,
        tags: updatedVideo.tags ? updatedVideo.tags.split(",").map((t) => t.trim()) : [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to update video." }, { status: 500 });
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
    await prisma.video.delete({ where: { id } });

    return NextResponse.json({ success: true, message: "Video deleted." });
  } catch {
    return NextResponse.json({ error: "Failed to delete video." }, { status: 500 });
  }
}
