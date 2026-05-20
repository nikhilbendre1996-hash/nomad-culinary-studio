const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const inputDir = path.join(__dirname, "../public/images/hero-mid/Images for _Where product finds story_");
const outputDir = path.join(__dirname, "../public/images/hero-mid/optimized");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Curated list of 14 images to optimize and map directly to slots 01-14
const fileMapping = [
  { source: "Copy of Anardana.jpg", target: "01.webp" },
  { source: "Copy of DSC01648-Edit.jpg", target: "02.webp" },
  { source: "Copy of DSC01823-Edit.jpg", target: "03.webp" },
  { source: "Copy of DSC08100.jpg", target: "04.webp" },
  { source: "Copy of DSC08293.jpg", target: "05.webp" },
  { source: "Copy of Khatti Meethi Shakarkandhi.jpg", target: "06.webp" },
  { source: "Copy of NCS01995.jpg", target: "07.webp" },
  { source: "Copy of NCS02205.jpg", target: "08.webp" },
  { source: "Copy of NCS05463.JPG", target: "09.webp" },
  { source: "Copy of NCS08042.jpg", target: "10.webp" },
  { source: "Copy of NCS08250.jpg", target: "11.webp" },
  { source: "Copy of Patiala Rose Lassi.jpg", target: "12.webp" },
  { source: "Copy of Punjabi Haveli Murgh.jpg", target: "13.webp" },
  { source: "Copy of Subz Makkai Soup.jpg", target: "14.webp" }
];

async function run() {
  console.log(`Starting optimization of ${fileMapping.length} curated images...`);

  for (const item of fileMapping) {
    const inputPath = path.join(inputDir, item.source);
    const outputPath = path.join(outputDir, item.target);

    if (!fs.existsSync(inputPath)) {
      console.error(`Source file not found: ${item.source}`);
      continue;
    }

    try {
      const metadata = await sharp(inputPath).metadata();
      const originalSizeMB = (fs.statSync(inputPath).size / (1024 * 1024)).toFixed(2);

      await sharp(inputPath)
        .resize({
          width: 1000,
          height: 1000,
          fit: "inside",
          withoutEnlargement: true
        })
        .webp({ quality: 80 })
        .toFile(outputPath);

      const optimizedSizeKB = (fs.statSync(outputPath).size / 1024).toFixed(2);
      console.log(`Optimized: ${item.source} (${originalSizeMB} MB) -> ${item.target} (${optimizedSizeKB} KB)`);
    } catch (error) {
      console.error(`Error optimizing ${item.source}:`, error);
    }
  }

  console.log("\nAll selected hero-mid images have been optimized successfully!");
}

run();
