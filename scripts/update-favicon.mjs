import fs from "fs";
import path from "path";
import sharp from "sharp";

const sourceImagePath = "C:\\Users\\ASUS\\Downloads\\ChatGPT Image Sep 17, 2026, 06_36_46 PM.png";

async function run() {
  console.log("Checking source image:", sourceImagePath);
  if (!fs.existsSync(sourceImagePath)) {
    throw new Error(`Source image not found at ${sourceImagePath}`);
  }

  const sourceMeta = await sharp(sourceImagePath).metadata();
  console.log(`Source dimensions: ${sourceMeta.width}x${sourceMeta.height}, format: ${sourceMeta.format}`);

  // Generate PNG buffers for various sizes
  const sizes = [16, 32, 48, 64, 180, 192, 512];
  const buffers = {};

  for (const size of sizes) {
    buffers[size] = await sharp(sourceImagePath)
      .resize(size, size, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toBuffer();
    console.log(`Generated ${size}x${size} PNG buffer (${buffers[size].length} bytes)`);
  }

  // Write app icons
  const icon32Path = path.join(process.cwd(), "src", "app", "icon.png");
  const appleIconPath = path.join(process.cwd(), "src", "app", "apple-icon.png");
  const publicIconPath = path.join(process.cwd(), "public", "icon.png");
  const publicAppleIconPath = path.join(process.cwd(), "public", "apple-icon.png");

  fs.writeFileSync(icon32Path, buffers[32]);
  console.log(`Wrote ${icon32Path}`);

  fs.writeFileSync(appleIconPath, buffers[180]);
  console.log(`Wrote ${appleIconPath}`);

  fs.writeFileSync(publicIconPath, buffers[32]);
  console.log(`Wrote ${publicIconPath}`);

  fs.writeFileSync(publicAppleIconPath, buffers[180]);
  console.log(`Wrote ${publicAppleIconPath}`);

  // Build ICO file containing 16x16, 32x32, 48x48
  const icoSizes = [16, 32, 48];
  const numImages = icoSizes.length;

  // ICO header: 6 bytes
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type 1 = ICO
  header.writeUInt16LE(numImages, 4); // Number of images

  // Directory entries: 16 bytes per image
  const directoryEntries = [];
  let currentOffset = 6 + (numImages * 16);

  for (const size of icoSizes) {
    const imgBuf = buffers[size];
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size === 256 ? 0 : size, 0); // Width
    entry.writeUInt8(size === 256 ? 0 : size, 1); // Height
    entry.writeUInt8(0, 2); // Color palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(imgBuf.length, 8); // Size of image data
    entry.writeUInt32LE(currentOffset, 12); // Offset to image data

    directoryEntries.push(entry);
    currentOffset += imgBuf.length;
  }

  const icoBuffer = Buffer.concat([
    header,
    ...directoryEntries,
    ...icoSizes.map(size => buffers[size])
  ]);

  const publicFaviconPath = path.join(process.cwd(), "public", "favicon.ico");
  const appFaviconPath = path.join(process.cwd(), "src", "app", "favicon.ico");

  fs.writeFileSync(publicFaviconPath, icoBuffer);
  console.log(`Wrote ${publicFaviconPath} (${icoBuffer.length} bytes)`);

  fs.writeFileSync(appFaviconPath, icoBuffer);
  console.log(`Wrote ${appFaviconPath} (${icoBuffer.length} bytes)`);

  console.log("All favicon and icon files successfully updated!");
}

run().catch(err => {
  console.error("Error updating favicon:", err);
  process.exit(1);
});

