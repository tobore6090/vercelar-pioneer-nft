const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "metadata");
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

for (let i = 1; i <= 10000; i++) {
  const token = {
    name: `Vercelar Pioneer Badge #${i}`,
    description: "Vercelar Pioneer Badge awarded to verified early campaign participants. Minting includes a refundable anti-bot deposit as described on the official Vercelar site.",
    image: "ipfs://REPLACE_WITH_IMAGE_CID/vercelar-pioneer-badge.svg",
    external_url: "https://vercelar.xyz",
    attributes: [
      { trait_type: "Collection", value: "Vercelar Pioneer Badge" },
      { trait_type: "Badge Type", value: "Pioneer" },
      { trait_type: "Edition", value: i },
      { trait_type: "Max Supply", value: 10000 },
      { trait_type: "Campaign", value: "Vercelar Launch" }
    ]
  };

  fs.writeFileSync(path.join(outputDir, `${i}.json`), JSON.stringify(token, null, 2));
}

console.log("Generated 10,000 Vercelar Pioneer Badge metadata files.");
