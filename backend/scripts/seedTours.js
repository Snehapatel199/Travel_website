import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

import { connectDB } from "../config/db.js";
import Tour from "../models/Tour.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const jsonPath = path.join(
    __dirname,
    "..",
    "..",
    "frontend",
    "src",
    "assets",
    "data",
    "tours.json"
  );

  const raw = fs.readFileSync(jsonPath, "utf-8");
  const tours = JSON.parse(raw);

  await connectDB(process.env.MONGO_URI);

  // Make it repeatable
  await Tour.deleteMany({});

  // Normalize photos to be served by CRA public/ folder
  const normalized = tours.map((t) => ({
    ...t,
    photo: t.photo?.startsWith("/")
      ? `http://localhost:3000${t.photo}`
      : t.photo,
    reviews: [],
  }));

  // The json contains duplicate titles; Tour schema has title unique:true.
  // With ordered:false Mongo will insert what it can and still throw at the end.
  try {
    const inserted = await Tour.insertMany(normalized, { ordered: false });
    // eslint-disable-next-line no-console
    console.log(`Seeded tours: ${inserted.length}`);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn("Seed completed with duplicates skipped.");
    // eslint-disable-next-line no-console
    console.warn(err?.message || err);
  }
  process.exit(0);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

