import { NextRequest, NextResponse } from "next/server";
import { getDb, getGridFSBucket } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import AdmZip from "adm-zip";

// GET /api/products - Retrieve all products
export async function GET() {
  try {
    const db = await getDb();
    const products = await db.collection("products").find({}).toArray();
    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

// Helper to parse product form data
async function parseProductFormData(formData: FormData) {
  const name = formData.get("name") as string;
  const subName = formData.get("subName") as string;
  const price = formData.get("price") as string;
  const priceNum = Number(formData.get("priceNum") || 0);
  const description = formData.get("description") as string;
  const themeColor = formData.get("themeColor") as string;
  const gradient = formData.get("gradient") as string;
  const family = formData.get("family") as string;
  const concentration = formData.get("concentration") as string;
  const sillage = formData.get("sillage") as string;
  const longevity = formData.get("longevity") as string;

  const features = JSON.parse((formData.get("features") as string) || "[]");
  const stats = JSON.parse((formData.get("stats") as string) || "[]");
  const season = JSON.parse((formData.get("season") as string) || "[]");
  const occasion = JSON.parse((formData.get("occasion") as string) || "[]");
  const ingredients = JSON.parse((formData.get("ingredients") as string) || "[]");

  const section1 = JSON.parse((formData.get("section1") as string) || "{}");
  const section2 = JSON.parse((formData.get("section2") as string) || "{}");
  const section3 = JSON.parse((formData.get("section3") as string) || "{}");
  const section4 = JSON.parse((formData.get("section4") as string) || "{}");
  
  const detailsSection = JSON.parse((formData.get("detailsSection") as string) || "{}");
  const craftsmanshipSection = JSON.parse((formData.get("craftsmanshipSection") as string) || "{}");
  const buyNowSection = JSON.parse((formData.get("buyNowSection") as string) || "{}");

  return {
    name,
    subName,
    price,
    priceNum,
    description,
    themeColor,
    gradient,
    features,
    stats,
    section1,
    section2,
    section3,
    section4,
    detailsSection,
    craftsmanshipSection,
    buyNowSection,
    ingredients,
    family,
    concentration,
    sillage,
    longevity,
    season,
    occasion,
  };
}

// POST /api/products - Upload new product and extract zip containing frame sequence to GridFS
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const fields = await parseProductFormData(formData);

    if (!fields.name || !fields.price) {
      return NextResponse.json({ error: "Name and Price are required fields" }, { status: 400 });
    }

    // Generate clean ID from name
    let productId = fields.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const db = await getDb();
    const productsCollection = db.collection("products");

    // Make sure ID is unique, append numeric suffix if it exists
    let uniqueId = productId;
    let count = 1;
    while (await productsCollection.findOne({ id: uniqueId })) {
      uniqueId = `${productId}-${count}`;
      count++;
    }
    productId = uniqueId;

    const bucket = await getGridFSBucket();

    // Parse and upload optional Product Shot file
    let productShotUrl = "";
    const productShotFile = formData.get("productShot") as File | null;
    if (productShotFile && productShotFile.size > 0) {
      console.log(`Uploading product shot image for product ID: ${productId}`);
      const shotBuffer = Buffer.from(await productShotFile.arrayBuffer());
      const shotFilename = `${productId}_product_shot_${Date.now()}`;
      
      await new Promise<void>((resolve, reject) => {
        const uploadStream = bucket.openUploadStream(shotFilename, {
          metadata: {
            productId: productId,
            type: "product_shot",
            contentType: productShotFile.type,
          },
        });
        uploadStream.on("finish", () => resolve());
        uploadStream.on("error", (err) => reject(err));
        uploadStream.write(shotBuffer);
        uploadStream.end();
      });
      productShotUrl = `/api/products/${productId}/shot`;
    }

    // Retrieve zip file
    const zipFile = formData.get("zipFile") as File | null;
    if (!zipFile) {
      return NextResponse.json({ error: "An animation frame sequence ZIP file is required" }, { status: 400 });
    }

    const zipBuffer = Buffer.from(await zipFile.arrayBuffer());
    let zip: AdmZip;
    try {
      zip = new AdmZip(zipBuffer);
    } catch (e) {
      return NextResponse.json({ error: "Invalid zip file format" }, { status: 400 });
    }

    const zipEntries = zip.getEntries();
    const validEntries = zipEntries.filter(
      (entry) =>
        !entry.isDirectory &&
        /\.(jpe?g)$/i.test(entry.entryName) &&
        !entry.entryName.includes("__MACOSX")
    );

    if (validEntries.length === 0) {
      return NextResponse.json(
        { error: "No image files found in the ZIP archive" },
        { status: 400 }
      );
    }

    validEntries.sort((a, b) => a.entryName.localeCompare(b.entryName, undefined, { numeric: true }));

    console.log(`Extracting and saving ${validEntries.length} frames to GridFS for product ID: ${productId}`);

    const uploadPromises = validEntries.map((entry, idx) => {
      const frameIndex = idx + 1;
      const standardizedName = `frame_${String(frameIndex).padStart(3, "0")}.jpg`;
      const fileContent = entry.getData();

      return new Promise<void>((resolve, reject) => {
        const uploadStream = bucket.openUploadStream(standardizedName, {
          metadata: {
            productId: productId,
            contentType: "image/jpeg",
          },
        });
        uploadStream.on("finish", () => resolve());
        uploadStream.on("error", (err) => reject(err));
        uploadStream.write(fileContent);
        uploadStream.end();
      });
    });

    await Promise.all(uploadPromises);

    // Save product details into database
    const productDoc = {
      ...fields,
      id: productId,
      folderPath: `/api/products/${productId}/frames`,
      productShotUrl,
      createdAt: new Date(),
    };

    await productsCollection.insertOne(productDoc);
    console.log(`Product ${fields.name} successfully uploaded and created with ID: ${productId}`);

    return NextResponse.json({ success: true, product: productDoc });
  } catch (error: any) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: error.message || "Failed to create product" }, { status: 500 });
  }
}

// PUT /api/products - Edit existing product details (and optionally replace animation frames in GridFS)
export async function PUT(request: NextRequest) {
  try {
    const formData = await request.formData();
    const id = formData.get("id") as string; // The existing unique product id

    if (!id) {
      return NextResponse.json({ error: "Missing product ID for update" }, { status: 400 });
    }

    const fields = await parseProductFormData(formData);
    const db = await getDb();
    const productsCollection = db.collection("products");

    const existingProduct = await productsCollection.findOne({ id });
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const bucket = await getGridFSBucket();

    // Parse and upload optional Product Shot file
    let productShotUrl = existingProduct.productShotUrl || "";
    const productShotFile = formData.get("productShot") as File | null;
    if (productShotFile && productShotFile.size > 0) {
      console.log(`Updating product shot image for product ID: ${id}`);
      
      // Delete old product shot from GridFS first
      const oldShotFiles = await db
        .collection("product_frames.files")
        .find({
          "metadata.productId": id,
          "metadata.type": "product_shot",
        })
        .toArray();
      
      for (const oldShot of oldShotFiles) {
        try {
          await bucket.delete(oldShot._id);
        } catch (e) {
          console.error("Failed to delete old product shot:", e);
        }
      }

      // Upload new product shot
      const shotBuffer = Buffer.from(await productShotFile.arrayBuffer());
      const shotFilename = `${id}_product_shot_${Date.now()}`;
      
      await new Promise<void>((resolve, reject) => {
        const uploadStream = bucket.openUploadStream(shotFilename, {
          metadata: {
            productId: id,
            type: "product_shot",
            contentType: productShotFile.type,
          },
        });
        uploadStream.on("finish", () => resolve());
        uploadStream.on("error", (err) => reject(err));
        uploadStream.write(shotBuffer);
        uploadStream.end();
      });
      productShotUrl = `/api/products/${id}/shot`;
    }

    // Retrieve zip file for replacing frames
    const zipFile = formData.get("zipFile") as File | null;
    if (zipFile && zipFile.size > 0) {
      const zipBuffer = Buffer.from(await zipFile.arrayBuffer());
      let zip: AdmZip;
      try {
        zip = new AdmZip(zipBuffer);
      } catch (e) {
        return NextResponse.json({ error: "Invalid zip file format" }, { status: 400 });
      }

      const zipEntries = zip.getEntries();
      const validEntries = zipEntries.filter(
        (entry) =>
          !entry.isDirectory &&
          /\.(jpe?g)$/i.test(entry.entryName) &&
          !entry.entryName.includes("__MACOSX")
      );

      if (validEntries.length > 0) {
        validEntries.sort((a, b) => a.entryName.localeCompare(b.entryName, undefined, { numeric: true }));

        // 1. Delete old frames from GridFS (excluding product shots)
        const oldFiles = await db
          .collection("product_frames.files")
          .find({
            "metadata.productId": id,
            "metadata.type": { $ne: "product_shot" },
          })
          .toArray();
        
        console.log(`Deleting ${oldFiles.length} old frames for product ID: ${id}`);
        for (const oldFile of oldFiles) {
          try {
            await bucket.delete(oldFile._id);
          } catch (delError) {
            console.error("Failed to delete individual file from GridFS:", delError);
          }
        }

        // 2. Upload new frames to GridFS
        console.log(`Uploading ${validEntries.length} new frames for product ID: ${id}`);
        const uploadPromises = validEntries.map((entry, idx) => {
          const frameIndex = idx + 1;
          const standardizedName = `frame_${String(frameIndex).padStart(3, "0")}.jpg`;
          const fileContent = entry.getData();

          return new Promise<void>((resolve, reject) => {
            const uploadStream = bucket.openUploadStream(standardizedName, {
              metadata: {
                productId: id,
                contentType: "image/jpeg",
              },
            });
            uploadStream.on("finish", () => resolve());
            uploadStream.on("error", (err) => reject(err));
            uploadStream.write(fileContent);
            uploadStream.end();
          });
        });

        await Promise.all(uploadPromises);
      }
    }

    // Save product details into database
    const updateDoc = {
      ...fields,
      productShotUrl,
      updatedAt: new Date(),
    };

    await productsCollection.updateOne({ id }, { $set: updateDoc });
    console.log(`Product ${fields.name} (ID: ${id}) successfully updated.`);

    const updatedProduct = await productsCollection.findOne({ id });
    return NextResponse.json({ success: true, product: updatedProduct });
  } catch (error: any) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: error.message || "Failed to update product" }, { status: 500 });
  }
}
