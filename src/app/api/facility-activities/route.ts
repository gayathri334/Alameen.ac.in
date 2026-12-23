import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/facility-activities — Fetch facility activities with media items
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const facilitySlug = searchParams.get("facilitySlug");
    const academicYear = searchParams.get("academicYear");

    const activities = await prisma.facilityActivity.findMany({
      where: {
        ...(facilitySlug ? { facility: { slug: facilitySlug } } : {}),
        ...(academicYear ? { academicYear } : {})
      },
      include: {
        facility: { select: { name: true, slug: true } },
        mediaMap: {
          include: {
            mediaItem: true
          },
          orderBy: { displayOrder: "asc" }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ success: true, count: activities.length, data: activities });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch facility activities", details: error.message },
      { status: 500 }
    );
  }
}
