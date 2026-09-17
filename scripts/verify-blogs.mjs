import fs from "fs";
import path from "path";

const postFiles = [
  "post-1-buying-guide.ts",
  "post-2-best-players.ts",
  "post-3-nba-streaming.ts",
  "post-4-channel-zapping.ts",
  "post-5-apple-tv.ts",
  "post-6-internet-speed.ts",
  "post-7-firestick-setup.ts",
  "post-8-sports-streaming.ts",
  "post-9-black-screen-fix.ts"
];

console.log("================================================================================");
console.log("                    NIGMATV BLOG REWRITE & UPGRADE VERIFICATION                 ");
console.log("================================================================================");

let totalWords = 0;
let allPass = true;

postFiles.forEach((file, index) => {
  const filePath = path.join(process.cwd(), "src", "data", "posts", file);
  const content = fs.readFileSync(filePath, "utf8");

  // Extract metadata
  const titleMatch = content.match(/title:\s*"([^"]+)"/);
  const slugMatch = content.match(/slug:\s*"([^"]+)"/);
  const imageMatch = content.match(/image:\s*"([^"]+)"/);

  const title = titleMatch ? titleMatch[1] : "UNKNOWN";
  const slug = slugMatch ? slugMatch[1] : "UNKNOWN";
  const image = imageMatch ? imageMatch[1] : "UNKNOWN";

  // Content body
  const bodyStart = content.indexOf("content: `") + 10;
  const bodyEnd = content.lastIndexOf("`\n};");
  const body = content.substring(bodyStart, bodyEnd);

  const wordCount = body.split(/\s+/).length;
  totalWords += wordCount;

  // Image verification
  const imageDiskPath = path.join(process.cwd(), "public", image.replace(/^\//, ""));
  const imageExists = fs.existsSync(imageDiskPath);

  // Inline images
  const inlineImgs = (body.match(/!\[.*?\]\(.*?\)/g) || []).length;

  // Internal links
  const internalLinks = (body.match(/\]\(\/[^)]+\)/g) || []).map(l => l.slice(2, -1));

  // Brand mentions
  const brandMentions = (body.match(/NigmaTv/gi) || []).length;

  const passed = wordCount >= 4000 && imageExists && inlineImgs === 0;
  if (!passed) allPass = false;

  console.log(`\nARTICLE ${index + 1}: ${title}`);
  console.log(`  Slug            : /blog/${slug}`);
  console.log(`  Word Count      : ${wordCount.toLocaleString()} words [${wordCount >= 4000 ? "PASS >= 4000" : "FAIL < 4000"}]`);
  console.log(`  Featured Image  : ${image} [${imageExists ? "EXISTS ON DISK" : "MISSING"}]`);
  console.log(`  Inline Images   : ${inlineImgs} [${inlineImgs === 0 ? "NONE (PASS)" : "FAIL"}]`);
  console.log(`  Brand Mentions  : ${brandMentions} mentions of NigmaTv`);
  console.log(`  Internal Links  : ${[...new Set(internalLinks)].join(", ")}`);
});

console.log("\n================================================================================");
console.log(`TOTAL ARTICLES    : ${postFiles.length}`);
console.log(`TOTAL WORDS       : ${totalWords.toLocaleString()} words across all articles`);
console.log(`AVERAGE PER POST  : ${Math.round(totalWords / postFiles.length).toLocaleString()} words`);
console.log(`ALL ARTICLES PASS : ${allPass ? "YES (100% COMPLIANT)" : "NO"}`);
console.log("================================================================================");

