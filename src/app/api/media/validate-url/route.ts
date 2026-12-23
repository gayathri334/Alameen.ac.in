import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { url, expectedType } = await request.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json({ valid: false, error: "Invalid URL provided" }, { status: 400 });
    }

    try {
      new URL(url); // Syntax check
    } catch {
      return NextResponse.json({ valid: false, error: "Malformed URL format" });
    }

    // Perform HEAD request to check URL status & Content-Type
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    let res = await fetch(url, { method: "HEAD", signal: controller.signal }).catch(() => null);

    // Fallback to GET if HEAD method is blocked by target server
    if (!res || !res.ok) {
      res = await fetch(url, { method: "GET", signal: controller.signal, headers: { Range: "bytes=0-100" } }).catch(() => null);
    }

    clearTimeout(timeoutId);

    if (!res || !res.ok) {
      return NextResponse.json({
        valid: false,
        error: `URL did not resolve cleanly (HTTP status: ${res?.status || "Unreachable/CORS"})`
      });
    }

    const contentType = res.headers.get("content-type") || "";

    if (expectedType === "image" && !contentType.includes("image") && !url.match(/\.(jpg|jpeg|png|webp|svg|gif)($|\?)/i)) {
      return NextResponse.json({
        valid: false,
        contentType,
        error: `Content-Type (${contentType || "unknown"}) is not a valid image`
      });
    }

    if (expectedType === "pdf" && !contentType.includes("pdf") && !url.match(/\.pdf($|\?)/i)) {
      return NextResponse.json({
        valid: false,
        contentType,
        error: `Content-Type (${contentType || "unknown"}) is not a PDF document`
      });
    }

    return NextResponse.json({
      valid: true,
      url,
      contentType,
      status: res.status
    });
  } catch (err: any) {
    return NextResponse.json({ valid: false, error: err.message }, { status: 500 });
  }
}
