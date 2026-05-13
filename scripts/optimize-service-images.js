const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const serviceFolders = [
  "e-com",
  "product photography",
  "resturant content"
];

const baseDir = path.join(__dirname, "../public/images");

async function optimizeFolder(folderName) {
  const inputDir = path.join(baseDir, folderName);
  const outputDir = path.join(inputDir, "optimized");

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const files = fs.readdirSync(inputDir);
  const imageFiles = files.filter((file) => /\.(jpg|jpeg|png)$/i.test(file));

  console.log(`\n--- Optimizing ${folderName} (${imageFiles.length} images) ---`);

  for (const file of imageFiles) {
    const inputPath = path.join(inputDir, file);
    const fileNameWithoutExt = path.parse(file).name;
    const outputPath = path.join(outputDir, `${fileNameWithoutExt}.webp`);

    try {
      await sharp(inputPath)
        .resize({ height: 1200, withoutEnlargement: true }) // Higher res for vertical blocks
        .webp({ quality: 80 })
        .toFile(outputPath);

      console.log(`Optimized: ${file} -> ${path.basename(outputPath)}`);
    } catch (error) {
      console.error(`Error optimizing ${file}:`, error);
    }
  }
}

async function run() {
  for (const folder of serviceFolders) {
    await optimizeFolder(folder);
  }
  console.log("\nAll service images have been optimized!");
}

run();
