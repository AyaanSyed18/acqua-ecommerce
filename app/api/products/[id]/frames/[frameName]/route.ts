import { NextRequest, NextResponse } from "next/server";
import { getDb, getGridFSBucket } from "@/lib/mongodb";

type RouteParams = {
  params: Promise<{
    id: string;
    frameName: string;
  }>;
};

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id, frameName } = await params;

    const db = await getDb();
    
    // Find the file metadata in the product_frames bucket
    const file = await db.collection("product_frames.files").findOne({
      filename: frameName,
      "metadata.productId": id,
    });

    if (!file) {
      return new NextResponse("Frame not found", { status: 404 });
    }

    const bucket = await getGridFSBucket();
    const downloadStream = bucket.openDownloadStream(file._id);

    // Convert the Node.js Readable stream to a web ReadableStream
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

    return new Response(webStream, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("Error streaming frame from GridFS:", error);
    return new NextResponse("Failed to retrieve frame", { status: 500 });
  }
}
