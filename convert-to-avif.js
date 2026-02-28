const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

async function convertToAvif(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return;

    const avifPath = filePath.replace(/\.(jpg|jpeg|png|webp)$/i, '.avif');

    try {
        await sharp(filePath)
            .avif({ quality: 80 })
            .toFile(avifPath);

        console.log(`✓ Converted: ${path.basename(filePath)} -> ${path.basename(avifPath)}`);

        // Delete original file
        fs.unlinkSync(filePath);
        console.log(`  Deleted original: ${path.basename(filePath)}`);
    } catch (error) {
        console.error(`✗ Error converting ${filePath}:`, error.message);
    }
}

async function processDirectory(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            await processDirectory(fullPath);
        } else if (entry.isFile()) {
            await convertToAvif(fullPath);
        }
    }
}

async function main() {
    console.log('Converting images to AVIF format...\n');
    await processDirectory(publicDir);
    console.log('\n✓ Done!');
}

main();
