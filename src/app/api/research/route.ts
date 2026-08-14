import { NextResponse } from "next/server";
import { prisma, getResearchPapers } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { researchSchema } from "@/lib/validations";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query") || undefined;
    const journal = searchParams.get("journal") || undefined;
    const year = searchParams.get("year") || undefined;
    const tag = searchParams.get("tag") || undefined;

    const papers = await getResearchPapers({ query, journal, year, tag });
    return NextResponse.json({ success: true, data: papers });
  } catch {
    return NextResponse.json({ error: "Failed to fetch research papers." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const result = researchSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid research paper payload." }, { status: 400 });
    }

    const data = result.data;
    const paper = await prisma.researchPaper.create({
      data: {
        title: data.title,
        journal: data.journal,
        year: data.year,
        link: data.link || "#",
        summary: data.summary,
        specialty: data.specialty,
        tags: Array.isArray(data.tags) ? data.tags.join(", ") : data.tags,
        authors: data.authors,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          ...paper,
          tags: paper.tags ? paper.tags.split(",").map((t) => t.trim()) : [],
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to create research paper." }, { status: 500 });
  }
}
