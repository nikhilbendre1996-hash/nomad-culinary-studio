const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, '../public/images/s3');
const outputDir = path.join(__dirname, '../public/images/s3/optimized');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Ensure the folder exists
fs.readdir(inputDir, async (err, files) => {
  if (err) {
    console.error("Could not list the directory.", err);
    process.exit(1);
  }

  const imageFiles = files.filter(file => /\.(jpg|jpeg|png)$/i.test(file));

  console.log(`Found ${imageFiles.length} images to optimize.`);

  for (const file of imageFiles) {
    const inputPath = path.join(inputDir, file);
    const fileNameWithoutExt = path.parse(file).name;
    const outputPath = path.join(outputDir, `${fileNameWithoutExt}.webp`);

    try {
      await sharp(inputPath)
        .resize({ width: 800, withoutEnlargement: true }) // Resize to reasonable width
        .webp({ quality: 80 }) // Convert to webp with 80% quality
        .toFile(outputPath);
      
      console.log(`Optimized: ${file} -> ${path.basename(outputPath)}`);
    } catch (error) {
      console.error(`Error optimizing ${file}:`, error);
    }
  }

  console.log("All images have been optimized!");
});
