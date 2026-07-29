# Vercelar Pioneer Badge NFT Package

This package contains:

- `images/vercelar-pioneer-badge.svg` — NFT image artwork with the Vercelar logo and `PIONEER BADGE` text.
- `metadata/1.json` to `metadata/10000.json` — metadata files for a 10,000 NFT collection.
- `collection.json` — optional collection-level metadata.

## Before deployment

Replace this placeholder in every metadata file:

```text
ipfs://REPLACE_WITH_IMAGE_CID/vercelar-pioneer-badge.svg
```

with the real image URI after uploading the SVG to IPFS, Arweave, or your chosen storage.

## Suggested smart contract max supply

```solidity
uint256 public constant MAX_SUPPLY = 10000;
```

## Important

The metadata files alone do not mint NFTs. You still need an ERC-721 smart contract and a mint function connected to your website.
