import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sanitizeTextInput } from "@/lib/security";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const doctor = await prisma.doctorBio.findUnique({
      where: { slug },
    });

    if (!doctor) {
      return NextResponse.json({ error: "Doctor bio not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: doctor });
  } catch {
    return NextResponse.json({ error: "Failed to fetch doctor bio" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = await request.json();

    const existing = await prisma.doctorBio.findUnique({
      where: { slug },
    });

    if (!existing) {
      return NextResponse.json({ error: "Doctor bio not found" }, { status: 404 });
    }

    const updated = await prisma.doctorBio.update({
      where: { slug },
      data: {
        name: sanitizeTextInput(body.name || existing.name, 255),
        title: sanitizeTextInput(body.title || existing.title, 500),
        degrees: sanitizeTextInput(body.degrees || existing.degrees, 500),
        tagline: sanitizeTextInput(body.tagline || existing.tagline, 500),
        photo: body.photo || existing.photo,
        summary: sanitizeTextInput(body.summary || existing.summary, 5000),
        experienceYears: sanitizeTextInput(body.experienceYears || existing.experienceYears, 50),
        publicationsCount: sanitizeTextInput(body.publicationsCount || existing.publicationsCount, 50),
        citationsCount: sanitizeTextInput(body.citationsCount || existing.citationsCount, 50),
        booksCount: sanitizeTextInput(body.booksCount || existing.booksCount, 50),
        qualifications: sanitizeTextInput(body.qualifications || existing.qualifications, 5000),
        positions: sanitizeTextInput(body.positions || existing.positions, 5000),
        concepts: sanitizeTextInput(body.concepts || existing.concepts, 5000),
        awards: sanitizeTextInput(body.awards || existing.awards, 5000),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Doctor biography updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json({ error: "Failed to update doctor bio" }, { status: 500 });
  }
}
