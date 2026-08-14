import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "client_ip";
    const rateLimit = checkRateLimit(`contact_${ip}`, 3, 60 * 1000);

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error: `Too many submissions. Please wait ${rateLimit.resetInSeconds} seconds before sending another message.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form input.", details: result.error.format() },
        { status: 400 }
      );
    }

    const data = result.data;
    const dateStr = new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

    const inquiry = await prisma.inquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        status: "new",
        date: dateStr,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for contacting Bharti Hospital. Our team will get back to you shortly.",
        id: inquiry.id,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to submit message. Please try again later." },
      { status: 500 }
    );
  }
}
