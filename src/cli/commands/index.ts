import { Command } from "commander";
import path from "node:path";
import chalk from "chalk";
import { walkProject, saveManifest } from "../../walker/fileWalker.js";
import { chunkFile } from "../../parser/chunker.js";
import { SymbolTable } from "../../graph/symbolTable.js";
import { EdgeResolver } from "../../graph/edgeResolver.js";
import { GraphStore } from "../../graph/graphStore.js";
import { embedChunks } from "../../embeddings/geminiClient.js";
import { VectorStore } from "../../embeddings/hnswIndex.js";
import { loadConfig } from "../../utils/configLoader.js";

export function registerIndexCommand(program: Command) {
  program
    .command("index [rootDir]")
    .description("Index the codebase (chunking, graph, and optionally embeddings)")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const start = Date.now();
      const config = await loadConfig(rootDir);

      // Store API Key if provided, or load from config
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(rootDir, apiKey);
        }
      }

      console.error(chalk.cyan(`Indexing ${rootDir}...`));

      // 1. Walk & Hash
      const files = await walkProject(rootDir);
      console.error(chalk.green(`✓ Found ${files.length} changed files.`));

      const symbolTable = new SymbolTable();
      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const graphStore = new GraphStore(dbPath);
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of files) {
        const { chunks, refs } = await chunkFile(file);
        allChunks.push(...chunks);
        allRefs.push(...refs);
        for (const chunk of chunks) {
          symbolTable.addChunk(chunk);
        }
      }

      // 3. Resolve Graph
      const resolver = new EdgeResolver(symbolTable);
      const edges = resolver.resolveEdges(allRefs, allChunks);
      
      graphStore.insertChunks(allChunks);
      graphStore.insertEdges(edges);
      graphStore.insertUnresolvedRefs(allRefs);

      // 4. Embeddings
      let embeddingCount = 0;
      if (options.withEmbeddings) {
        console.error(chalk.cyan("Generating embeddings..."));
        const embeddings = await embedChunks(allChunks);
        embeddingCount = embeddings.length;
        const vectorStore = new VectorStore(10000, rootDir);
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update
      const manifest = { files: {} as Record<string, string> };
      for (const file of files) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(rootDir, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Files scanned: ${files.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
