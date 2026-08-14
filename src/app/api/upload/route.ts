import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import fs from "fs";
import path from "path";
import crypto from "crypto";

// Allowed MIME types per SECURITY_UPDATED (1).md Rule 8
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
];

// Max file size: 5 MB per SECURITY_UPDATED (1).md Rule 14
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    // 1. Authorization check per Rule 20
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    // 2. Rate limiting check per Rule 2
    const rateLimit = checkRateLimit(`upload_${session.id}`, 10, 60 * 1000);
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: `Upload rate limit exceeded. Retry in ${rateLimit.resetInSeconds}s` },
        { status: 429 }
      );
    }

    // 3. Parse Multipart Form Data
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // 4. File Size Check per Rule 14
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File size exceeds maximum limit of 5 MB." },
        { status: 400 }
      );
    }

    // 5. MIME Type Validation per Rule 8
    if (!ALLOWED_MIME_TYPES.includes(file.type.toLowerCase())) {
      return NextResponse.json(
        { error: "Invalid file type. Allowed formats: JPG, PNG, WEBP, PDF." },
        { status: 400 }
      );
    }

    // 6. Safe File Naming & Path Traversal Prevention per Rule 8
    const extension = path.extname(file.name).toLowerCase() || ".jpg";
    // Sanitize extension
    const safeExtension = [".jpg", ".jpeg", ".png", ".webp", ".pdf"].includes(extension)
      ? extension
      : ".jpg";

    const randomName = `${crypto.randomUUID()}${safeExtension}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, randomName);
    const buffer = Buffer.from(await file.arrayBuffer());

    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${randomName}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName: randomName,
    });
  } catch (error) {
    // 7. Generic Error Handling per Rule 15 (No stack trace leak)
    return NextResponse.json(
      { error: "An error occurred during file upload." },
      { status: 500 }
    );
  }
}
