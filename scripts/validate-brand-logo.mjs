import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const approvedPath = resolve("public/assets/logo/kubera-ai-logo-approved.png");
const assetsPath = resolve("src/content/assets.ts");
const sitePath = resolve("src/content/site.ts");
const headerPath = resolve("src/components/core/Header.tsx");
const expectedSha256 = "bc2942eb48509d4024869668061d59a3a6d004436d741a67028d8f4d0e2ec4ce";
const expectedSourceCommit = "d659cc5bea172602af2a8bafac1a18bab7790f75";
const bytes = readFileSync(approvedPath);
const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (!existsSync(approvedPath) || !bytes.subarray(0, 8).equals(signature)) {
  throw new Error("Approved primary logo is missing or is not a valid PNG signature.");
}
const sha256 = createHash("sha256").update(bytes).digest("hex");
if (sha256 !== expectedSha256) throw new Error(`Approved logo SHA-256 mismatch: ${sha256}`);
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1536 || height !== 1024) throw new Error(`Approved logo dimensions mismatch: ${width}x${height}`);

const assets = readFileSync(assetsPath, "utf8");
const site = readFileSync(sitePath, "utf8");
const header = readFileSync(headerPath, "utf8");
for (const [label, content] of [["asset registry", assets], ["site config", site]]) {
  if (!content.includes("/assets/logo/kubera-ai-logo-approved.png")) throw new Error(`${label} does not use approved logo`);
  if (content.includes("/assets/logo/kubera-ai-logo-source.jpg")) throw new Error(`${label} still uses obsolete globe JPG`);
}
if (!assets.includes('name: "kubera-logo-main"') || !assets.includes(`d659cc5bea172602af2a8bafac1a18bab7790f75`)) {
  throw new Error(`Primary logo provenance is missing approved source commit ${expectedSourceCommit}`);
}
if (!header.includes('getAssetByName("kubera-logo-main")')) throw new Error("Header is not connected to the primary logo registry");
console.log(`Brand logo valid: ${width}x${height}, SHA-256 ${sha256}, source ${expectedSourceCommit}`);
