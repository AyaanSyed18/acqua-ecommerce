import { MongoClient } from "mongodb";
import * as path from "path";
import * as fs from "fs";

// Manually load env configuration so this script can run standalone
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  const match = envContent.match(/^MONGODB_URI=(.+)$/m);
  if (match && match[1]) {
    process.env.MONGODB_URI = match[1].trim();
  }
}

async function runTests() {
  console.log("=== RUNNING DB & GRIDFS INTEGRITY TESTS ===");

  // Dynamically import to ensure process.env.MONGODB_URI is populated first
  const { getDb, getGridFSBucket } = await import("../lib/mongodb");

  // 1. Connection Test
  console.log("1. Testing MongoDB connection...");
  const db = await getDb();
  console.log("   Successfully connected to database:", db.databaseName);

  // 2. Products Retrieval Test
  console.log("2. Querying products collection...");
  const products = await db.collection("products").find({}).toArray();
  console.log(`   Found ${products.length} products in the database.`);
  if (products.length === 0) {
    throw new Error("Failure: No products found in the database. Did you seed first?");
  }
  
  // Verify basic product structure exists for BLU, ORO, SCILLA
  const expectedIds = ["blu", "oro", "scilla"];
  const databaseIds = products.map(p => p.id);
  const containsExpected = expectedIds.every(id => databaseIds.includes(id));
  if (containsExpected) {
    console.log("   All standard products (BLU, ORO, SCILLA) verified in database!");
  } else {
    console.warn("   Warning: Some standard products are missing. Present IDs:", databaseIds);
  }

  // 3. GridFS Write/Read Test
  console.log("3. Testing GridFS bucket read/write integrity...");
  const bucket = await getGridFSBucket();
  const testFilename = `test_integrity_${Date.now()}.txt`;
  const testBuffer = Buffer.from("De La Perfume GridFS Integrity Test Content", "utf-8");

  // Write test
  console.log("   Writing test file to GridFS...");
  const fileId = await new Promise<any>((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(testFilename, {
      metadata: {
        test: true,
        contentType: "text/plain",
      }
    });
    uploadStream.on("finish", () => resolve(uploadStream.id));
    uploadStream.on("error", (err) => reject(err));
    uploadStream.write(testBuffer);
    uploadStream.end();
  });
  console.log("   Successfully wrote file with ID:", fileId);

  // Read test
  console.log("   Reading test file back from GridFS...");
  const readBuffer = await new Promise<Buffer>((resolve, reject) => {
    const downloadStream = bucket.openDownloadStream(fileId);
    const chunks: Buffer[] = [];
    downloadStream.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    downloadStream.on("end", () => resolve(Buffer.concat(chunks)));
    downloadStream.on("error", (err) => reject(err));
  });

  const readContent = readBuffer.toString("utf-8");
  if (readContent !== testBuffer.toString("utf-8")) {
    throw new Error(`Data mismatch: Expected "${testBuffer.toString()}", got "${readContent}"`);
  }
  console.log("   Read verification matches write content!");

  // Cleanup test
  console.log("   Cleaning up test file from GridFS...");
  await bucket.delete(fileId);
  console.log("   Successfully deleted test file.");

  console.log("\n=== ALL INTEGRITY TESTS PASSED SUCCESSFULLY ===");
  process.exit(0);
}

runTests().catch((err) => {
  console.error("\n❌ TEST FAILURE:", err);
  process.exit(1);
});
