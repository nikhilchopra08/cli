import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { walkProject } from "../src/walker/fileWalker.js";
import { chunkFile } from "../src/parser/chunker.js";
import { SymbolTable } from "../src/graph/symbolTable.js";
import { EdgeResolver } from "../src/graph/edgeResolver.js";
import { GraphStore } from "../src/graph/graphStore.js";
import chalk from "chalk";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Default to current project root, or use path from CLI argument
const rootDir = process.argv[2] 
  ? path.resolve(process.argv[2]) 
  : path.resolve(__dirname, "..");

async function testProject() {
  console.log(chalk.bold.blue(`\n=== Testing AI Context Generator Pipeline on ${path.basename(rootDir)} ===`));
  console.log(chalk.dim(`Project Root: ${rootDir}\n`));

  // 1. Walk the project
  console.log(chalk.cyan(`Step 1: Walking project...`));
  const files = await walkProject(rootDir);
  console.log(chalk.green(`✓ Found ${files.length} source files.\n`));

  const symbolTable = new SymbolTable();
  const graphStore = new GraphStore();
  graphStore.clear();

  const allChunks = [];
  const allRefs = [];

  // 2. Chunk each file
  console.log(chalk.cyan(`Step 2: Parsing and Chunking...`));
  
  for (const file of files) {
    process.stdout.write(chalk.dim(`  Processing ${file.relativePath}... `));
    try {
      const { chunks, refs } = await chunkFile(file);
      allChunks.push(...chunks);
      allRefs.push(...refs);
      
      for (const chunk of chunks) {
        symbolTable.addChunk(chunk);
      }
      
      console.log(chalk.green(`${chunks.length} chunks`));
    } catch (error) {
      console.log(chalk.red(`FAILED`));
      console.error(error);
    }
  }

  // 3. Resolve Edges
  console.log(chalk.cyan(`\nStep 3: Resolving Edges...`));
  const resolver = new EdgeResolver(symbolTable);
  const edges = resolver.resolveEdges(allRefs, allChunks);
  console.log(chalk.green(`✓ Resolved ${edges.length} edges from ${allRefs.length} raw references.`));

  // 4. Persistence
  console.log(chalk.cyan(`\nStep 4: Persisting to SQLite...`));
  graphStore.insertChunks(allChunks);
  graphStore.insertEdges(edges);
  graphStore.insertUnresolvedRefs(allRefs.filter(r => !edges.find(e => e.fromChunkId === r.fromChunkId && e.toChunkId === r.rawReference))); // Simplified
  console.log(chalk.green(`✓ Data saved to .context-engine/graph.db`));

  console.log(chalk.bold.blue(`\n=== Summary ===`));
  console.log(`Total Files indexed: ${files.length}`);
  console.log(`Total Semantic Chunks: ${allChunks.length}`);
  console.log(`Total Resolved Edges: ${edges.length}`);
  console.log(`Total Unresolved Refs: ${allRefs.length - edges.length}`);
  console.log(chalk.bold.green(`\nPipeline test successful! ready for Phase 5 (Embeddings).\n`));
}

testProject().catch(err => {
    console.error(chalk.red("Pipeline test failed:"), err);
});
