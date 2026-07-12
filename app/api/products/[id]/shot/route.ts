import { NextRequest, NextResponse } from "next/server";
import { getDb, getGridFSBucket } from "@/lib/mongodb";

type RouteParams = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const db = await getDb();
    
    // Find the product shot file metadata in GridFS
    const file = await db.collection("product_frames.files").findOne({
      "metadata.productId": id,
      "metadata.type": "product_shot",
    });

    if (!file) {
      return new NextResponse("Product shot not found", { status: 404 });
    }

    const bucket = await getGridFSBucket();
    const downloadStream = bucket.openDownloadStream(file._id);

    // Convert Node.js Readable stream to Web ReadableStream
    const webStream = new ReadableStream({
      start(controller) {
        downloadStream.on("data", (chunk) => {
          controller.enqueue(chunk);
        });
        downloadStream.on("end", () => {
          controller.close();
        });
        downloadStream.on("error", (err) => {
          controller.error(err);
        });
      },
      cancel() {
        downloadStream.destroy();
      },
    });

    const contentType = file.metadata?.contentType || "image/png";

    return new Response(webStream, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("Error streaming product shot from GridFS:", error);
    return new NextResponse("Failed to retrieve product shot", { status: 500 });
  }
}
