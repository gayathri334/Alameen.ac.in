import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Admin Client with Service Role Key for bucket creation & write access
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const BUCKETS = [
  "gallery",
  "documents",
  "nptel-certificates",
  "faculty-photos",
  "department-logos",
];

// Ensure all required Supabase Storage Buckets exist with Public Read access
export async function POST() {
  try {
    const results = [];

    for (const bucketName of BUCKETS) {
      const { data: existingBucket } = await supabaseAdmin.storage.getBucket(bucketName);

      if (!existingBucket) {
        const { data, error } = await supabaseAdmin.storage.createBucket(bucketName, {
          public: true,
          fileSizeLimit: 52428800, // 50MB
        });

        if (error) {
          results.push({ bucket: bucketName, status: "error", message: error.message });
        } else {
          results.push({ bucket: bucketName, status: "created", data });
        }
      } else {
        // Ensure existing bucket is public
        await supabaseAdmin.storage.updateBucket(bucketName, { public: true });
        results.push({ bucket: bucketName, status: "already_exists_and_verified_public" });
      }
    }

    return NextResponse.json({ success: true, results });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Failed to initialize storage buckets", details: err.message },
      { status: 500 }
    );
  }
}

// Upload file endpoint
export async function PUT(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const bucket = (formData.get("bucket") as string) || "gallery";
    const folder = (formData.get("folder") as string) || "uploads";

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    // Sanitize file name
    const timestamp = Date.now();
    const cleanFileName = `${folder}/${timestamp}_${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Supabase Storage using Admin Client
    const { data, error } = await supabaseAdmin.storage
      .from(bucket)
      .upload(cleanFileName, buffer, {
        contentType: file.type,
        upsert: true,
      });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    // Get public URL
    const { data: publicUrlData } = supabaseAdmin.storage
      .from(bucket)
      .getPublicUrl(cleanFileName);

    return NextResponse.json({
      success: true,
      bucket,
      filePath: cleanFileName,
      publicUrl: publicUrlData.publicUrl,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Upload failed", details: err.message },
      { status: 500 }
    );
  }
}
