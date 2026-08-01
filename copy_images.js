const fs = require('fs');
const path = require('path');

const srcFiles = [
  "C:/Users/nikhi/.gemini/antigravity-ide/brain/1688bcea-1d20-4932-aab4-b63e6ea4e5b3/mint_ice_cream_1785491795804.png",
  "C:/Users/nikhi/.gemini/antigravity-ide/brain/1688bcea-1d20-4932-aab4-b63e6ea4e5b3/strawberry_ice_cream_1785491882300.png",
  "C:/Users/nikhi/.gemini/antigravity-ide/brain/1688bcea-1d20-4932-aab4-b63e6ea4e5b3/vanilla_ice_cream_1785491902228.png"
];

const destNames = ["mint.png", "strawberry.png", "vanilla.png"];

const publicDir = path.join(__dirname, 'imges');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

srcFiles.forEach((src, i) => {
  const dest = path.join(publicDir, destNames[i]);
  try {
    fs.copyFileSync(src, dest);
    console.log(`Successfully copied ${destNames[i]} to imges/ folder.`);
  } catch (err) {
    console.error(`Failed to copy ${destNames[i]}:`, err.message);
  }
});
