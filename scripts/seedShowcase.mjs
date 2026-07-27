import { ConvexHttpClient } from "convex/browser";
import fs from "fs";
import path from "path";

// 1. Load NEXT_PUBLIC_CONVEX_URL from .env.local
const envPath = path.join(process.cwd(), ".env.local");
if (!fs.existsSync(envPath)) {
  console.error("Error: .env.local file not found.");
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, "utf8");
const match = envContent.match(/NEXT_PUBLIC_CONVEX_URL\s*=\s*(.+)/);
if (!match) {
  console.error("Error: NEXT_PUBLIC_CONVEX_URL not found in .env.local");
  process.exit(1);
}

const convexUrl = match[1].trim().replace(/['"]/g, "");
console.log(`Using Convex URL: ${convexUrl}`);

const client = new ConvexHttpClient(convexUrl);

// 2. Define static items
const showcaseItems = [
  {
    title: "Cocktail Detail",
    serviceName: "product story-telling",
    note: "Macro-level liquid and ice textures that bring out colour, condensation, and premium finish.",
    image: "01.webp",
  },
  {
    title: "Bottle & Glass",
    serviceName: "product story-telling",
    note: "Overhead composition with deliberate shadows that give each vessel its own weight and story.",
    image: "02.webp",
  },
  {
    title: "Festive Spread",
    serviceName: "digital ads",
    note: "Seasonal product staging designed to hold warmth, gift appeal, and storefront click-through.",
    image: "03.webp",
  },
  {
    title: "Sweets Flat-lay",
    serviceName: "product story-telling",
    note: "Premium gift-box composition with texture layering for catalogue, social, and print-ready usage.",
    image: "04.webp",
  },
  {
    title: "Product Hero",
    serviceName: "digital ads",
    note: "Bold, colour-blocked hero treatment structured for impact across PDP pages and paid drops.",
    image: "05.webp",
  },
  {
    title: "PDP Pairing",
    serviceName: "digital ads",
    note: "Clean product-with-food styling for conversion-optimised listings and homepage hero placements.",
    image: "06.webp",
  },
  {
    title: "Pack & Serve",
    serviceName: "digital ads",
    note: "Packaging-meets-plated styling built for storefronts where food context drives purchase intent.",
    image: "07.webp",
  },
  {
    title: "Lifestyle Active",
    serviceName: "digital ads",
    note: "Athletic lifestyle integration that positions the product within aspirational daily routines.",
    image: "08.webp",
  },
  {
    title: "Social Scene",
    serviceName: "digital ads",
    note: "Warm, candid product-in-use imagery designed for social storytelling and brand relatability.",
    image: "09.webp",
  },
  {
    title: "Packaging Grid",
    serviceName: "product story-telling",
    note: "Controlled repetition study that showcases full product range with clarity and visual rhythm.",
    image: "10.webp",
  },
  {
    title: "Dim Sum Spread",
    serviceName: "recipe content",
    note: "Atmospheric table-down coverage that captures kitchen craft, colour, and dining ritual together.",
    image: "11.webp",
  },
  {
    title: "Lifestyle Edit",
    serviceName: "f&b content",
    note: "Editorial flat-lay built for lifestyle positioning, seasonal campaigns, and aspirational brand reach.",
    image: "12.webp",
  },
  {
    title: "Game Night",
    serviceName: "f&b content",
    note: "Playful scenario-driven composition designed for social reach, shareability, and brand personality.",
    image: "13.webp",
  },
  {
    title: "Pattern Play",
    serviceName: "f&b content",
    note: "Repetition-led composition with complementary ingredients for hero banners and grid placements.",
    image: "14.webp",
  },
];

async function seed() {
  try {
    // 3. Initialize Services in Convex
    console.log("Initializing default services...");
    const serviceIds = await client.mutation("showcase:initServices", {});
    console.log("Services initialized:", serviceIds);

    // Create a map of serviceName -> serviceId
    const serviceMap = {};
    for (const s of serviceIds) {
      serviceMap[s.name.toLowerCase()] = s.id;
    }

    // 4. Check if items already exist
    const existingItems = await client.query("showcase:listItems", {});
    if (existingItems.length > 0) {
      console.log(`Showcase items table already contains ${existingItems.length} items. Skipping seeding to prevent duplicates.`);
      return;
    }

    // 5. Upload and Seed images
    console.log(`Starting upload and seeding for ${showcaseItems.length} items...`);
    let count = 0;
    for (const item of showcaseItems) {
      const serviceId = serviceMap[item.serviceName];
      if (!serviceId) {
        console.warn(`Warning: Service ID not found for service name: ${item.serviceName}. Skipping item ${item.title}.`);
        continue;
      }

      const imgPath = path.join(process.cwd(), "public", "images", "s3", "optimized", item.image);
      if (!fs.existsSync(imgPath)) {
        console.error(`Error: Image file not found at ${imgPath}`);
        continue;
      }

      console.log(`Uploading ${item.image} for "${item.title}"...`);
      const fileData = fs.readFileSync(imgPath);

      // Generate upload URL
      const uploadUrl = await client.mutation("files:generateUploadUrl", {});

      // Upload file to Convex storage
      const uploadRes = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": "image/webp" },
        body: fileData,
      });

      if (!uploadRes.ok) {
        throw new Error(`Failed to upload ${item.image} to storage: ${uploadRes.statusText}`);
      }

      const { storageId } = await uploadRes.json();
      console.log(`Uploaded storage ID: ${storageId}`);

      // Create showcase item
      count++;
      await client.mutation("showcase:createItem", {
        title: item.title,
        serviceId,
        note: item.note,
        imageId: storageId,
        order: count,
      });
      console.log(`Seeded item: "${item.title}" linked to "${item.serviceName}"`);
    }

    console.log(`Success! Seeding completed. Loaded ${count} showcase items.`);
  } catch (error) {
    console.error("Seeding failed with error:", error);
    process.exit(1);
  }
}

seed();
