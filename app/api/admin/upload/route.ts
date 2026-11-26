import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_MIME_PREFIXES = ["image/", "application/pdf"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Admin login required." },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "No file selected." },
        { status: 400 }
      );
    }

    const isAllowed = ALLOWED_MIME_PREFIXES.some((prefix) =>
      file.type.startsWith(prefix)
    );
    if (!isAllowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Only image files (PNG, JPG, WebP, SVG) and PDFs are allowed.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, message: "File exceeds maximum 10 MB limit." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const ext = path.extname(file.name) || (file.type === "application/pdf" ? ".pdf" : ".png");
    const baseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 50) || "asset";

    const uniqueName = `${Date.now()}-${baseName}${ext.toLowerCase()}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");

    try {
      await mkdir(uploadsDir, { recursive: true });
      await writeFile(path.join(uploadsDir, uniqueName), buffer);
      return NextResponse.json({
        success: true,
        url: `/uploads/${uniqueName}`,
        message: "File uploaded to /uploads/",
      });
    } catch {
      // Fallback to inline base64 data URI if running on read-only serverless filesystem
      if (file.size <= 2.5 * 1024 * 1024) {
        const base64 = buffer.toString("base64");
        const dataUrl = `data:${file.type};base64,${base64}`;
        return NextResponse.json({
          success: true,
          url: dataUrl,
          message: "Encoded as portable inline asset.",
        });
      }
      return NextResponse.json(
        {
          success: false,
          message:
            "Filesystem is read-only for large files. Paste an external/cloud URL instead.",
        },
        { status: 500 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Upload failed.",
      },
      { status: 500 }
    );
  }
}
