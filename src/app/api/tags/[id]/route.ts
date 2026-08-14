import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";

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
    await prisma.tagItem.delete({ where: { id } });

    return NextResponse.json({ success: true, message: "Tag deleted successfully." });
  } catch {
    return NextResponse.json({ error: "Failed to delete tag." }, { status: 500 });
  }
}
