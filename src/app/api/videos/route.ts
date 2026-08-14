import { NextResponse } from "next/server";
import { prisma, getVideos } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { videoSchema } from "@/lib/validations";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query") || undefined;
    const tag = searchParams.get("tag") || undefined;
    const specialty = searchParams.get("specialty") || undefined;

    const videos = await getVideos({ query, tag, specialty });
    return NextResponse.json({ success: true, data: videos });
  } catch {
    return NextResponse.json({ error: "Failed to fetch videos." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const result = videoSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid video payload." }, { status: 400 });
    }

    const data = result.data;
    const video = await prisma.video.create({
      data: {
        title: data.title,
        videoUrl: data.videoUrl,
        thumbnail: data.thumbnail || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
        duration: data.duration || "15 mins",
        speaker: data.speaker,
        specialty: data.specialty,
        tags: Array.isArray(data.tags) ? data.tags.join(", ") : data.tags,
        date: data.date || new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          ...video,
          tags: video.tags ? video.tags.split(",").map((t) => t.trim()) : [],
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to create video post." }, { status: 500 });
  }
}
