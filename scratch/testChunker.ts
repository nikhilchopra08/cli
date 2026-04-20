import { chunkFile } from "../src/parser/chunker.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const exampleFile = {
  absolutePath: path.resolve(__dirname, "../scratch/testClass.ts"),
  relativePath: "scratch/testClass.ts",
  language: "typescript",
  hash: "dummy",
};

async function test() {
  console.log(`Chunking ${exampleFile.relativePath}...`);
  const { chunks, refs } = await chunkFile(exampleFile);
  console.log(`Found ${chunks.length} chunks and ${refs.length} refs.`);
  
  chunks.forEach(c => {
    console.log(`\n--- Chunk: ${c.fqn} [${c.chunkLevel}] ---`);
    console.log(`Type: ${c.chunkType}`);
    console.log(`Lines: ${c.startLine}-${c.endLine}`);
    console.log(`Summary/Text: ${c.rawText.substring(0, 200)}...`);
  });
}

test().catch(console.error);
