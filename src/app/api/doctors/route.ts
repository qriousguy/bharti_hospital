import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const doctors = await prisma.doctorBio.findMany({
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ success: true, data: doctors });
  } catch {
    return NextResponse.json({ error: "Failed to fetch doctor bios" }, { status: 500 });
  }
}
