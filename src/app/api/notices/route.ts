import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/notices — Fetch notices (with optional category & department filter)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const departmentId = searchParams.get("departmentId");

    const notices = await prisma.notice.findMany({
      where: {
        isActive: true,
        ...(category ? { category: category as any } : {}),
        ...(departmentId ? { departmentId } : {})
      },
      include: {
        department: { select: { name: true, shortCode: true } },
        publisher: { select: { name: true, email: true } }
      },
      orderBy: [
        { isPinned: "desc" },
        { publishDate: "desc" }
      ]
    });

    return NextResponse.json({ success: true, count: notices.length, data: notices });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch notices", details: error.message },
      { status: 500 }
    );
  }
}

// POST /api/notices — Create a new notice (Super Admin & Dept Admin)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, category, departmentId, content, attachmentUrl, publishedBy, isPinned, publishDate, expiryDate } = body;

    if (!title || !content || !publishedBy) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: title, content, publishedBy" },
        { status: 400 }
      );
    }

    const newNotice = await prisma.notice.create({
      data: {
        title,
        category: category || "general",
        departmentId: departmentId || null,
        content,
        attachmentUrl: attachmentUrl || null,
        publishedBy,
        isPinned: Boolean(isPinned),
        publishDate: publishDate ? new Date(publishDate) : new Date(),
        expiryDate: expiryDate ? new Date(expiryDate) : null
      }
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        adminId: publishedBy,
        action: "created_notice",
        entityType: "notice",
        entityId: newNotice.id,
        changes: { title, category, departmentId }
      }
    });

    return NextResponse.json({ success: true, data: newNotice }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to create notice", details: error.message },
      { status: 500 }
    );
  }
}
