import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/media — Fetch media items by category slug
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get("categorySlug");

    const mediaItems = await prisma.mediaItem.findMany({
      where: {
        isActive: true,
        ...(categorySlug ? { category: { slug: categorySlug } } : {})
      },
      include: {
        category: { select: { name: true, slug: true } }
      },
      orderBy: { displayOrder: "asc" }
    });

    return NextResponse.json({ success: true, count: mediaItems.length, data: mediaItems });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch media items", details: error.message },
      { status: 500 }
    );
  }
}

// POST /api/media — Upload/Register a new media item
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { categoryId, fileUrl, fileType, altText, caption, displayOrder, uploadedBy } = body;

    if (!categoryId || !fileUrl || !uploadedBy) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: categoryId, fileUrl, uploadedBy" },
        { status: 400 }
      );
    }

    const newMedia = await prisma.mediaItem.create({
      data: {
        categoryId,
        fileUrl,
        fileType: fileType || "image",
        altText: altText || null,
        caption: caption || null,
        displayOrder: displayOrder || 0,
        uploadedBy
      }
    });

    return NextResponse.json({ success: true, data: newMedia }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to register media item", details: error.message },
      { status: 500 }
    );
  }
}
