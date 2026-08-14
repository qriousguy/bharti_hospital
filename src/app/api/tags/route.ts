import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";
import { tagSchema } from "@/lib/validations";

export async function GET() {
  try {
    const items = await prisma.tagItem.findMany({
      orderBy: { name: "asc" },
    });

    const specialties = items.filter((i) => i.type === "specialty");
    const tags = items.filter((i) => i.type === "tag");

    return NextResponse.json({
      success: true,
      data: {
        specialties,
        tags,
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch tags." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const result = tagSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid tag payload." }, { status: 400 });
    }

    const data = result.data;
    const newItem = await prisma.tagItem.create({
      data: {
        name: data.name,
        type: data.type,
        color: data.color || "blue",
      },
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create tag." }, { status: 500 });
  }
}
