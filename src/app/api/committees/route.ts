import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/committees — Fetch committees and their member lists
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    const committees = await prisma.committee.findMany({
      where: {
        ...(slug ? { slug } : {})
      },
      include: {
        members: {
          orderBy: { displayOrder: "asc" }
        }
      }
    });

    return NextResponse.json({ success: true, count: committees.length, data: committees });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch committees", details: error.message },
      { status: 500 }
    );
  }
}
