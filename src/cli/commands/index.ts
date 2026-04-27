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
    .command("index [rootDirs...]")
    .description("Index one or more codebases into a unified store")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirs, options) => {
      const roots = rootDirs.length > 0 ? (rootDirs as string[]).map((r: string) => path.resolve(r)) : [process.cwd()];
      const start = Date.now();
      
      // Use the first root as the primary project root for storing metadata
      const primaryRoot = roots[0];
      const config = await loadConfig(primaryRoot);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(primaryRoot, apiKey);
        }
      }

      console.error(chalk.cyan(`Indexing ${roots.length} root(s)...`));
      
      const allFiles = [];
      for (const root of roots) {
        const files = await walkProject(root);
        allFiles.push(...files);
      }
      
      console.error(chalk.green(`✓ Found ${allFiles.length} changed files across all roots.`));

      const symbolTable = new SymbolTable();
      const dbPath = path.join(primaryRoot, ".context-engine/graph.db");
      const graphStore = new GraphStore(dbPath);
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of allFiles) {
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
        const vectorStore = new VectorStore(1000000, primaryRoot);
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update (Simplified for multi-root: manifest in primaryRoot only)
      const manifest = { files: {} as Record<string, string> };
      for (const file of allFiles) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(primaryRoot, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Roots indexed: ${roots.length}`);
      console.error(`- Files scanned: ${allFiles.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
