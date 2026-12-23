import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/adminAuth";
import { getContentStore, updateContentStore } from "@/lib/contentStore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getContentStore());
}

export async function POST(req: NextRequest) {
  const token =
    req.cookies.get("admin_token")?.value ||
    req.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const authResult = verifyToken(token);
  if (!authResult.valid) {
    return NextResponse.json({ error: "Invalid or expired admin session token." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { section, data, changeDetails } = body;

    if (!section || !data) {
      return NextResponse.json({ error: "Section and data are required." }, { status: 400 });
    }

    const updated = updateContentStore(
      section,
      data,
      authResult.payload?.email || "geetorus@gmail.com",
      changeDetails || `Updated ${String(section).toUpperCase()} details`
    );

    return NextResponse.json({
      success: true,
      message: "Content updated and saved successfully.",
      content: updated,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Failed to update CMS content." }, { status: 500 });
  }
}
