import { walkProject } from "../src/walker/fileWalker.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

async function test() {
  console.log(`Walking project in ${rootDir}...`);
  const files = await walkProject(rootDir);
  console.log(`Found ${files.length} new/changed source files:`);
  files.forEach(f => {
    console.log(` - [${f.language}] ${f.relativePath} (${f.hash})`);
  });
}

test().catch(console.error);
