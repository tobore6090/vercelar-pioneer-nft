const fs = require("fs");
const path = require("path");

const metadataDir = path.join(__dirname, "metadata");

let badFiles = [];

const files = fs.readdirSync(metadataDir);

for (const file of files) {
  if (file.endsWith(".json") === false) {
    continue;
  }

  const filePath = path.join(metadataDir, file);

  try {
    JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    badFiles.push(file);
  }
}

if (badFiles.length > 0) {
  console.log("Bad JSON files:");
  console.log(badFiles.join(", "));
} else {
  console.log("All metadata JSON files are valid");
}
