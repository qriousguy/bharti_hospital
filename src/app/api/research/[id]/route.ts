import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";
import { researchSchema } from "@/lib/validations";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const paper = await prisma.researchPaper.findUnique({ where: { id } });

    if (!paper) {
      return NextResponse.json({ error: "Research paper not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        ...paper,
        tags: paper.tags ? paper.tags.split(",").map((t) => t.trim()) : [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to retrieve research paper." }, { status: 500 });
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
    const result = researchSchema.partial().safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid payload format." }, { status: 400 });
    }

    const data = result.data;
    const updateData: any = { ...data };

    if (Array.isArray(data.tags)) {
      updateData.tags = data.tags.join(", ");
    }

    const updatedPaper = await prisma.researchPaper.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: {
        ...updatedPaper,
        tags: updatedPaper.tags ? updatedPaper.tags.split(",").map((t) => t.trim()) : [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to update research paper." }, { status: 500 });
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
    await prisma.researchPaper.delete({ where: { id } });

    return NextResponse.json({ success: true, message: "Research paper deleted." });
  } catch {
    return NextResponse.json({ error: "Failed to delete research paper." }, { status: 500 });
  }
}
