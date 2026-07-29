const fs = require("fs");
const path = require("path");

const metadataDir = path.join(__dirname, "metadata");
const expectedImageUrl = "https://vercelar-pioneer-nft.pages.dev/images/vercelar-pioneer-badge.svg";

let wrongFiles = [];

const files = fs.readdirSync(metadataDir);

for (const file of files) {
  if (file.endsWith(".json") === false) {
    continue;
  }

  const filePath = path.join(metadataDir, file);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (data.image !== expectedImageUrl) {
    wrongFiles.push(file);
  }
}

if (wrongFiles.length > 0) {
  console.log("Files with wrong image URL:");
  console.log(wrongFiles.slice(0, 50).join(", "));

  if (wrongFiles.length > 50) {
    console.log(`And ${wrongFiles.length - 50} more files...`);
  }
} else {
  console.log("All image URLs are correct");
}
