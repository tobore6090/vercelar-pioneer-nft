const fs = require("fs");
const path = require("path");

const metadataDir = path.join(__dirname, "metadata");
const imageUrl = "https://vercelar-pioneer-nft.pages.dev/images/vercelar-pioneer-badge.svg";

const files = fs.readdirSync(metadataDir).filter(function (file) {
  return file.endsWith(".json");
});

for (const file of files) {
  const filePath = path.join(metadataDir, file);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  data.image = imageUrl;

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

console.log(`Updated ${files.length} metadata files.`);
