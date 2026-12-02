import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession, comparePassword, hashPassword } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const { currentPassword, newPassword, confirmPassword } = body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return NextResponse.json({ error: "All password fields are required." }, { status: 400 });
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json({ error: "New password and confirmation do not match." }, { status: 400 });
    }

    // Validate new password rules (8+ chars, upper, lower, number)
    const passValidation = loginSchema.shape.password.safeParse(newPassword);
    if (!passValidation.success) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User record not found." }, { status: 404 });
    }

    const isCurrentValid = await comparePassword(currentPassword, user.passwordHash);
    if (!isCurrentValid) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }

    const newHash = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return NextResponse.json({
      success: true,
      message: "Your password has been changed successfully.",
    });
  } catch {
    return NextResponse.json({ error: "Failed to change password. Please try again." }, { status: 500 });
  }
}
