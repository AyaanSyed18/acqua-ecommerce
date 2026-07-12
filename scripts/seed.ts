import { MongoClient, GridFSBucket } from "mongodb";
import * as path from "path";
import * as fs from "fs";
import { products } from "../data/products";

// Standalone env loader for local script running
const envPath = path.resolve(process.cwd(), ".env.local");
let mongodbUri = "mongodb://localhost:27017/de-la-perfume";

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  const match = envContent.match(/^MONGODB_URI=(.+)$/m);
  if (match && match[1]) {
    mongodbUri = match[1].trim();
  }
}

async function seed() {
  console.log("Connecting to MongoDB:", mongodbUri);
  const client = new MongoClient(mongodbUri);
  try {
    await client.connect();
  } catch (connectError) {
    console.error("Failed to connect to MongoDB. Is it running on port 27017?", connectError);
    process.exit(1);
  }
  
  const db = client.db();

  console.log("Ensuring unique index on products.id...");
  await db.collection("products").createIndex({ id: 1 }, { unique: true });

  const productsCollection = db.collection("products");
  const bucket = new GridFSBucket(db, { bucketName: "product_frames" });

  for (const product of products) {
    console.log(`\nProcessing product: ${product.name}...`);

    // 1. Check if product already exists
    const existing = await productsCollection.findOne({ id: product.id });
    if (existing) {
      console.log(`Product metadata for ${product.name} already exists. Updating details.`);
      const dbProduct = {
        ...product,
        folderPath: `/api/products/${product.id}/frames`,
      };
      // Exclude _id to prevent updating immutable primary keys
      const { id, ...updateFields } = dbProduct;
      await productsCollection.updateOne({ id: product.id }, { $set: updateFields });
    } else {
      const dbProduct = {
        ...product,
        folderPath: `/api/products/${product.id}/frames`,
      };
      await productsCollection.insertOne(dbProduct);
      console.log(`Inserted product metadata for ${product.name}.`);
    }

    // 2. Upload frames to GridFS if not already uploaded
    const existingFiles = await db
      .collection("product_frames.files")
      .find({ "metadata.productId": product.id })
      .toArray();

    if (existingFiles.length >= 192) {
      console.log(`All ${existingFiles.length} frames already uploaded for ${product.name}. Skipping frame upload.`);
      continue;
    }

    console.log(`Uploading frames for ${product.name} to GridFS (found ${existingFiles.length} existing)...`);
    const framesDir = path.resolve(process.cwd(), "public/images", product.id);

    if (!fs.existsSync(framesDir)) {
      console.error(`Frames directory not found: ${framesDir}`);
      continue;
    }

    let uploadCount = 0;
    for (let i = 1; i <= 192; i++) {
      const frameName = `frame_${String(i).padStart(3, "0")}.jpg`;
      const framePath = path.join(framesDir, frameName);

      if (!fs.existsSync(framePath)) {
        console.error(`Frame not found: ${framePath}`);
        continue;
      }

      // Check if this frame is already in GridFS
      const frameExists = existingFiles.some((f) => f.filename === frameName);
      if (frameExists) {
        continue;
      }

      const fileBuffer = fs.readFileSync(framePath);

      await new Promise<void>((resolve, reject) => {
        const uploadStream = bucket.openUploadStream(frameName, {
          metadata: {
            productId: product.id,
            contentType: "image/jpeg",
          },
        });
        uploadStream.on("finish", () => resolve());
        uploadStream.on("error", (err) => reject(err));
        uploadStream.write(fileBuffer);
        uploadStream.end();
      });
      uploadCount++;
    }
    console.log(`Uploaded ${uploadCount} new frames for ${product.name}.`);
  }

  await client.close();
  console.log("\nSeeding completed successfully!");
}

seed().catch((err) => {
  console.error("Error during seeding:", err);
  process.exit(1);
});
