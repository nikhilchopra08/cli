## File: src/embeddings/hnswIndex.ts

### src.embeddings.hnswIndex.DIMENSION (lines 6-6)
```typescript
const DIMENSION = 3072;
```

### src.embeddings.hnswIndex.VectorMeta (lines 8-12)
```typescript
interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}
```

### src.embeddings.hnswIndex.VectorStore (lines 14-106)
```typescript
Class: VectorStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.embeddings.hnswIndex.VectorStore.meta (lines 16-16)
```typescript
private meta: VectorMeta
```

### src.embeddings.hnswIndex.VectorStore.exists (lines 50-57)
```typescript
private async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
```

## File: scratch/testClass.ts

### scratch.testClass.TestClass (lines 4-16)
```typescript
Class: TestClass
Inheritance: 
Docstring: /**
 * This is a test class
 */
Methods:

```

### scratch.testClass.TestClass.constructor (lines 5-7)
```typescript
constructor(public name: string) {
    super();
  }
```

### scratch.testClass.TestClass.testMethod (lines 12-15)
```typescript
public testMethod(arg: string): number {
    console.log(this.name, arg);
    return 42;
  }
```

## File: context-engine-vscode/src/providers/statusBar.ts

### context-engine-vscode.src.providers.statusBar.StatusBarProvider (lines 4-44)
```typescript
Class: StatusBarProvider
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._statusBarItem (lines 5-5)
```typescript
private _statusBarItem: vscode.StatusBarItem
```

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.loadManifest (lines 47-55)
```typescript
async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}
```

### src.walker.fileWalker.saveManifest (lines 60-65)
```typescript
async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}
```

### src.walker.fileWalker.walkProject (lines 70-121)
```typescript
async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.EmbeddedChunk (lines 91-94)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

## File: src/retrieval/queryEngine.ts

### src.retrieval.queryEngine.retrieveContext (lines 12-87)
```typescript
async function retrieveContext(
  query: string,
  options: QueryOptions,
  db: Database,
  rootDir: string = "."
): Promise<string> {
  // 1. Vector Search
  const queryVector = await embedQuery(query);
  const vectorStore = new VectorStore(10000, rootDir);
  await vectorStore.init();
  const searchResults = vectorStore.search(queryVector, options.topK);

  const candidates = new Map<string, ScoredChunk>();

  // Fetch metadata from SQLite
  for (const res of searchResults) {
    if (!res.chunkId) continue;
    const chunkRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(res.chunkId) as any;
    if (chunkRow) {
      const chunk = mapDbRowToChunk(chunkRow);
      candidates.set(chunk.id, {
        chunk,
        score: 0,
        vectorScore: 1 - res.score, // HNSW distances to similarity
        graphProximity: 0,
        gitBoost: 0,
        alwaysInclude: false,
      });

      // 7.3 Parent Context Injection
      if (chunk.parentId) {
        const parentRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(chunk.parentId) as any;
        if (parentRow) {
          const parent = mapDbRowToChunk(parentRow);
          candidates.set(parent.id, {
            chunk: parent,
            score: 0,
            vectorScore: 0,
            graphProximity: 0,
            gitBoost: 0,
            alwaysInclude: true,
          });
        }
      }
    }
  }

  // 7.4 Adaptive Graph Expansion
  expandGraph(candidates, options.tokenBudget, db);

  // 7.5 Git Priority Boost
  const recentFiles = new Set(getRecentChanges());
  for (const sc of Array.from(candidates.values())) {
    if (recentFiles.has(sc.chunk.filePath)) {
      sc.gitBoost = 0.5;
    }
    if (options.anchorFile && sc.chunk.filePath === options.anchorFile) {
      sc.gitBoost = 1.0;
    }
  }

  // 7.6 Scoring & Ranking
  const scoredList = Array.from(candidates.values()).map(sc => {
    sc.score = calculateFinalScore(sc, options.weights);
    return sc;
  });

  scoredList.sort((a, b) => {
    if (a.alwaysInclude && !b.alwaysInclude) return -1;
    if (!a.alwaysInclude && b.alwaysInclude) return 1;
    return b.score - a.score;
  });

  // 7.7 Token Budget Assembly
  return assembleContext(scoredList, options.tokenBudget, db);
}
```

## File: src/cli/commands/index.ts

### src.cli.commands.index.registerIndexCommand (lines 13-99)
```typescript
function registerIndexCommand(program: Command) {
  program
    .command("index [rootDirs...]")
    .description("Index one or more codebases into a unified store")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirs, options) => {
      const roots = rootDirs.length > 0 ? rootDirs.map(r => path.resolve(r)) : [process.cwd()];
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
```

## File: src/graph/edgeResolver.ts

### src.graph.edgeResolver.EdgeResolver (lines 4-70)
```typescript
Class: EdgeResolver
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.edgeResolver.EdgeResolver.constructor (lines 5-5)
```typescript
constructor(private symbolTable: SymbolTable) {}
```

### src.graph.edgeResolver.EdgeResolver.resolveEdges (lines 10-43)
```typescript
public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }
```

## File: src/utils/tokenCounter.ts

### src.utils.tokenCounter.encoding (lines 3-3)
```typescript
const encoding = get_encoding("cl100k_base");
```

### src.utils.tokenCounter.countTokens (lines 8-10)
```typescript
function countTokens(text: string): number {
  return encoding.encode(text).length;
}
```

## File: src/generator/fileGenerator.ts

### src.generator.fileGenerator.generateFullContext (lines 9-52)
```typescript
async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  // For token counting we still need the content in memory for now, 
  // but we write it out efficiently.
  let contentBuffer = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  const stream = fs.createWriteStream(outputPath);
  stream.write("# Project Context\n\n");

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    let fileHeader = `## File: ${filePath}\n\n`;
    stream.write(fileHeader);
    contentBuffer += fileHeader;

    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      let chunkContent = `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      chunkContent += "```" + c.language + "\n";
      chunkContent += c.raw_text + "\n";
      chunkContent += "```\n\n";
      
      stream.write(chunkContent);
      contentBuffer += chunkContent;
    }
  }

  stream.end();

  const tokens = countTokens(contentBuffer);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  return { tokens, mode: mode === "auto" ? "full" : mode };
}
```

## File: src/retrieval/assembler.ts

### src.retrieval.assembler.expandGraph (lines 9-43)
```typescript
function expandGraph(
  candidates: Map<string, ScoredChunk>,
  budget: number,
  db: Database
): Map<string, ScoredChunk> {
  const edgeTypes = ["calls", "extends", "implements"] as any;
  
  for (let depth = 1; depth <= 3; depth++) {
    const currentTokens = Array.from(candidates.values()).reduce((sum, c) => sum + countTokens(c.chunk.rawText), 0);
    if (currentTokens > budget * 0.5) break;

    const proximity = depth === 1 ? 1.0 : (depth === 2 ? 0.6 : 0.3);
    const newNeighbors: Chunk[] = [];

    for (const scored of Array.from(candidates.values())) {
      newNeighbors.push(...getDependencies(scored.chunk.id, 1, edgeTypes, db));
      newNeighbors.push(...getDependents(scored.chunk.id, 1, edgeTypes, db));
    }

    for (const chunk of newNeighbors) {
      if (!candidates.has(chunk.id)) {
        candidates.set(chunk.id, {
          chunk,
          score: 0,
          vectorScore: 0,
          graphProximity: proximity,
          gitBoost: 0,
          alwaysInclude: false,
        });
      }
    }
  }

  return candidates;
}
```

### src.retrieval.assembler.assembleContext (lines 48-107)
```typescript
function assembleContext(
  sortedChunks: ScoredChunk[],
  budget: number,
  db: Database
): string {
  let currentTokens = 0;
  const included = new Map<string, Chunk>();

  // 1. Always include parents/containers first
  for (const sc of sortedChunks) {
    if (sc.alwaysInclude) {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 2. Include other chunks greedily
  for (const sc of sortedChunks) {
    if (included.has(sc.chunk.id)) continue;

    if (sc.chunk.chunkType === "class_container") {
      // If it's a container, we include it and its top 2 methods if they were found
      // For simplicity, we just include the container for now as requested
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    } else {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 3. Format as Markdown
  const filesMap = new Map<string, Chunk[]>();
  for (const chunk of Array.from(included.values())) {
    if (!filesMap.has(chunk.filePath)) filesMap.set(chunk.filePath, []);
    filesMap.get(chunk.filePath)!.push(chunk);
  }

  let output = "";
  for (const [filePath, chunks] of Array.from(filesMap.entries())) {
    output += `## File: ${filePath}\n\n`;
    for (const chunk of chunks.sort((a, b) => a.startLine - b.startLine)) {
      output += `### ${chunk.fqn} (lines ${chunk.startLine}-${chunk.endLine})\n`;
      output += "```" + chunk.language + "\n";
      output += chunk.rawText + "\n";
      output += "```\n\n";
    }
  }

  return output;
}
```

## File: src/cli/commands/generate.ts

### src.cli.commands.generate.registerGenerateCommand (lines 9-45)
```typescript
function registerGenerateCommand(program: Command) {
  program
    .command("generate [rootDir]")
    .description("Generate CODEBASE.md context file")
    .option("--output <path>", "Output file path")
    .option("--compact", "Force compact mode (containers only)")
    .option("--full", "Force full mode regardless of token count")
    .option("--budget <tokens>", "Token threshold for auto-compact", "80000")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const config = await loadConfig(rootDir);
      
      const outputPath = options.output || config.outputFile || "CODEBASE.md";
      const budget = parseInt(options.budget || config.budget);
      const mode = options.compact ? "compact" : (options.full ? "full" : "auto");

      console.error(chalk.cyan(`Generating context to ${outputPath}...`));
      
      const result = await generateFullContext(
        path.join(rootDir, ".context-engine/graph.db"),
        path.join(rootDir, outputPath),
        budget,
        mode
      );

      console.error(chalk.green(`✓ Context generated successfully.`));
      console.error(`- Tokens: ${result.tokens}`);
      console.error(`- Mode: ${result.mode}`);

      // 9.5 Token Efficiency
      const db = new Database(path.join(rootDir, ".context-engine/graph.db"));
      const allChunks = db.prepare("SELECT raw_text FROM chunks").all() as { raw_text: string }[];
      const totalSourceTokens = allChunks.reduce((sum, c) => sum + countTokens(c.raw_text), 0);
      const efficiency = ((result.tokens / totalSourceTokens) * 100).toFixed(1);
      console.error(`- Efficiency: ${efficiency}% of total indexed code`);
    });
}
```

## File: src/cli/commands/query.ts

### src.cli.commands.query.registerQueryCommand (lines 8-65)
```typescript
function registerQueryCommand(program: Command) {
  program
    .command("query <query>")
    .description("Retrieve relevant context for a query")
    .option("--file <path>", "Anchor retrieval to a specific file")
    .option("--budget <tokens>", "Token budget for assembled context", "16000")
    .option("--top-k <n>", "Number of vector search candidates", "20")
    .option("--format <fmt>", "Output format: text or json", "text")
    .action(async (query, options) => {
      const rootDir = process.cwd();
      const config = await loadConfig(rootDir);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(rootDir, apiKey);
        }
      }

      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const db = new Database(dbPath);

      const queryOptions = {
        tokenBudget: parseInt(options.budget || config.queryBudget),
        topK: parseInt(options.topK || config.topK),
        anchorFile: options.file,
        weights: config.scoringWeights!,
      };

      try {
        const context = await retrieveContext(query, queryOptions, db, rootDir);
        if (options.format === "json") {
          console.log(JSON.stringify({ query, context }));
        } else {
          console.log(context);
          
          // 9.5 Token Efficiency
          const { countTokens } = await import("../../utils/tokenCounter.js");
          const retrievalTokens = countTokens(context);
          const outputPath = path.join(rootDir, config.outputFile || "CODEBASE.md");
          try {
            const staticContent = await fs.readFile(outputPath, "utf-8");
            const staticTokens = countTokens(staticContent);
            const efficiency = ((retrievalTokens / staticTokens) * 100).toFixed(1);
            process.stderr.write(`- Retrieval Efficiency: ${efficiency}% of static context (${retrievalTokens} / ${staticTokens} tokens)\n`);
          } catch {
            process.stderr.write(`- Retrieval Tokens: ${retrievalTokens}\n`);
          }
        }
      } catch (error) {
        process.stderr.write(`Query failed: ${error}\n`);
        process.exit(1);
      }
    });
}
```

## File: src/parser/chunker.ts

### src.parser.chunker.generateId (lines 39-41)
```typescript
function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}
```

### src.parser.chunker.chunkFile (lines 43-126)
```typescript
async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  if (!parser) return { chunks: [], refs: [] };

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const tree = parser.parse(content);
    const root = tree.rootNode;

    const langDef = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

    function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
      const type = node.type;
      let currentChunk: Chunk | null = null;

      const isContainer = langDef.containerTypes.includes(type);
      const isMember = langDef.memberTypes.includes(type) && parentId !== null;
      const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

      if (isContainer || isMember || isTopLevel) {
        const fqn = langDef.getFQN(node, parentFQN);
        const id = generateId(file.relativePath, fqn);
        const shortName = node.childForFieldName("name")?.text || "anonymous";
        const docstring = langDef.getDocstring(node);
        
        let chunkType: ChunkType = "function";
        if (isContainer) chunkType = "class_container";
        else if (isMember) chunkType = "method";
        else if (type.includes("interface")) chunkType = "interface";
        else if (type.includes("type")) chunkType = "type_definition";
        else if (type.includes("import")) chunkType = "import_block";

        const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

        let rawText = node.text;
        if (isContainer) {
          const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
          const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
          const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
          
          const methodsSummary: string[] = [];
          for (const child of node.namedChildren) {
            if (langDef.memberTypes.includes(child.type)) {
              const methodName = child.childForFieldName("name")?.text || "anonymous";
              const methodDoc = langDef.getDocstring(child);
              methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
            }
          }
          rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
        }

        currentChunk = {
          id, fqn, shortName, chunkType, chunkLevel, parentId,
          filePath: file.relativePath,
          startLine: node.startPosition.row + 1,
          endLine: node.endPosition.row + 1,
          rawText, docstring,
          exported: true, language: file.language,
        };

        chunks.push(currentChunk);

        const nodeRefs = langDef.getReferences(node);
        nodeRefs.forEach(ref => {
          refs.push({ fromChunkId: id, rawReference: ref });
        });
      }

      for (const child of node.namedChildren) {
        processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
      }
    }

    processNode(root, null, fileFQNPrefix);
  } catch (error) {
    console.error(`Warning: Failed to parse ${file.relativePath}. Skipping. Error: ${error}`);
  }

  return { chunks, refs };
}
```

## File: context-engine-vscode/src/engine/runner.ts

### context-engine-vscode.src.engine.runner.execAsync (lines 7-7)
```typescript
const execAsync = promisify(exec);
```

### context-engine-vscode.src.engine.runner.runEngine (lines 18-56)
```typescript
async function runEngine(
  args: string[],
  cwd: string,
  onStderr?: (line: string) => void
): Promise<RunResult> {
  const cliPath = await getCliPath(cwd);
  
  return new Promise((resolve, reject) => {
    // On Windows, we might need shell: true depending on how it's installed
    const process = spawn(cliPath, args, { cwd, shell: true });
    
    let stdout = "";
    let stderr = "";

    process.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    process.stderr.on("data", (data) => {
      const line = data.toString();
      stderr += line;
      if (onStderr) {
        onStderr(line);
      }
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`Context Engine CLI failed with code ${code}\n${stderr}`));
      }
    });

    process.on("error", (err) => {
      reject(new Error(`Failed to start Context Engine CLI: ${err.message}`));
    });
  });
}
```

### context-engine-vscode.src.engine.runner.getCliPath (lines 62-78)
```typescript
async function getCliPath(workspaceRoot: string): Promise<string> {
  // 1. Check settings
  const config = vscode.workspace.getConfiguration("context-engine");
  const settingsPath = config.get<string>("cliPath");
  if (settingsPath && settingsPath !== "context-engine") {
    return settingsPath;
  }

  // 2. Check local node_modules
  const localBin = path.join(workspaceRoot, "node_modules", ".bin", "context-engine");
  if (await fileExists(localBin)) {
    return localBin;
  }

  // 3. Fallback to system PATH (default)
  return "context-engine";
}
```

### context-engine-vscode.src.engine.runner.fileExists (lines 80-87)
```typescript
async function fileExists(filePath: string): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(vscode.Uri.file(filePath));
    return true;
  } catch {
    return false;
  }
}
```

## File: src/utils/configLoader.ts

### src.utils.configLoader.AppConfig (lines 4-18)
```typescript
interface AppConfig {
  ignore?: string[];
  budget?: number;
  queryBudget?: number;
  topK?: number;
  scoringWeights?: {
    vector: number;
    graph: number;
    git: number;
  };
  adaptiveDepthThreshold?: number;
  outputFile?: string;
  embeddingModel?: string;
  apiKey?: string;
}
```

### src.utils.configLoader.DEFAULT_CONFIG (lines 20-32)
```typescript
const DEFAULT_CONFIG: AppConfig = {
  budget: 80000,
  queryBudget: 16000,
  topK: 20,
  scoringWeights: {
    vector: 0.6,
    graph: 0.25,
    git: 0.15,
  },
  adaptiveDepthThreshold: 0.5,
  outputFile: "CODEBASE.md",
  embeddingModel: "models/gemini-embedding-001",
};
```

### src.utils.configLoader.loadConfig (lines 34-44)
```typescript
async function loadConfig(rootDir: string): Promise<AppConfig> {
  const configPath = path.join(rootDir, ".context-engine.json");
  let userConfig: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    userConfig = JSON.parse(content);
  } catch {
    // No config file found
  }
  return { ...DEFAULT_CONFIG, ...userConfig };
}
```

## File: scripts/eval.ts

### scripts.eval.GoldenQuery (lines 6-9)
```typescript
interface GoldenQuery {
  query: string;
  expectedChunkIds: string[];
}
```

### scripts.eval.GOLDEN_SET (lines 11-21)
```typescript
const GOLDEN_SET: GoldenQuery[] = [
  {
    query: "How do I calculate file hashes?",
    expectedChunkIds: ["src.utils.hasher.computeHash"], // Simplified: using FQNs as a proxy for IDs for readability
  },
  {
    query: "How does the file walker handle ignoring files?",
    expectedChunkIds: ["src.walker.fileWalker.walkProject", "src.walker.fileWalker.DEFAULT_IGNORE"],
  },
  // ... Imagine 25-30 more here
];
```

### scripts.eval.runEval (lines 23-70)
```typescript
async function runEval() {
  const rootDir = process.cwd();
  const config = await loadConfig(rootDir);
  const db = new Database(".context-engine/graph.db");

  console.log(chalk.bold.blue("\n=== Starting Retrieval Evaluation ===\n"));

  let totalRecall = 0;

  for (const item of GOLDEN_SET) {
    console.log(`Query: "${item.query}"`);
    
    // We need to resolve FQNs to IDs for the eval
    const expectedIds = item.expectedChunkIds.map(fqn => {
      const row = db.prepare("SELECT id FROM chunks WHERE fqn = ?").get(fqn) as any;
      return row ? row.id : fqn;
    });

    const context = await retrieveContext(item.query, {
      tokenBudget: 16000,
      topK: 20,
      weights: config.scoringWeights!,
    }, db);

    // Check if expected IDs/FQNs appear in the context
    // This is a bit coarse (string matching) but works for a quick eval
    let foundCount = 0;
    for (const fqn of item.expectedChunkIds) {
      if (context.includes(fqn)) {
        foundCount++;
      }
    }

    const recall = foundCount / item.expectedChunkIds.length;
    totalRecall += recall;

    console.log(`  Recall: ${(recall * 100).toFixed(1)}% (${foundCount}/${item.expectedChunkIds.length})`);
  }

  const meanRecall = (totalRecall / GOLDEN_SET.length) * 100;
  console.log(chalk.bold.green(`\nMean Recall: ${meanRecall.toFixed(1)}%`));
  
  if (meanRecall >= 85) {
    console.log(chalk.bold.green("Result: PASS (Target > 85%)"));
  } else {
    console.log(chalk.bold.yellow("Result: FAIL (Target > 85%) - Tuning needed."));
  }
}
```

## File: context-engine-vscode/src/commands/queryContext.ts

### context-engine-vscode.src.commands.queryContext.registerQueryContext (lines 10-70)
```typescript
async function registerQueryContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.query', async () => {
    const editor = vscode.window.activeTextEditor;
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    // 1. Get query text (selection or input box)
    let query = editor?.document.getText(editor.selection);
    if (!query || query.trim() === '') {
      query = await vscode.window.showInputBox({
        prompt: 'Enter your code query',
        placeHolder: 'e.g., How is auth handled?'
      });
    }

    if (!query) return;

    // 2. Determine anchor file (current file)
    const activeFile = editor?.document.uri.fsPath;
    const args = ['query', query];
    if (activeFile) {
      args.push('--file', activeFile);
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Querying Context...",
    }, async () => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });

        // 3. Handle result options
        const action = await vscode.window.showQuickPick(
          ['Copy to Clipboard', 'Open in Panel', 'Insert at Cursor'],
          { placeHolder: 'Query complete! What would you like to do?' }
        );

        if (action === 'Copy to Clipboard') {
          await vscode.env.clipboard.writeText(result.stdout);
          vscode.window.showInformationMessage('Context copied to clipboard.');
        } else if (action === 'Open in Panel') {
          ContextPanel.show(result.stdout);
        } else if (action === 'Insert at Cursor' && editor) {
          editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, result.stdout);
          });
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Query failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/providers/contextPanel.ts

### context-engine-vscode.src.providers.contextPanel.ContextPanel (lines 3-119)
```typescript
Class: ContextPanel
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.currentPanel (lines 4-4)
```typescript
public static currentPanel: ContextPanel | undefined
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.show (lines 15-37)
```typescript
public static show(context: string) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    if (ContextPanel.currentPanel) {
      ContextPanel.currentPanel._panel.reveal(column);
      ContextPanel.currentPanel._update(context);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'contextPanel',
      'Context Output',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      }
    );

    ContextPanel.currentPanel = new ContextPanel(panel, context);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.dispose (lines 43-52)
```typescript
public dispose() {
    ContextPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }
```

## File: src/graph/symbolTable.ts

### src.graph.symbolTable.SymbolMetadata (lines 3-6)
```typescript
interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}
```

### src.graph.symbolTable.SymbolTable (lines 8-40)
```typescript
Class: SymbolTable
Inheritance: 
Docstring: N/A
Methods:

```

## File: src/types.ts

### src.types.Chunk (lines 13-27)
```typescript
interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}
```

### src.types.SourceFile (lines 49-54)
```typescript
interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}
```

### src.types.Manifest (lines 56-58)
```typescript
interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}
```

## File: scratch/testProject.ts

### scratch.testProject.testProject (lines 18-74)
```typescript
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
```

## File: context-engine-vscode/src/extension.ts

### context-engine-vscode.src.extension.statusBar (lines 10-10)
```typescript
let statusBar: StatusBarProvider;
```

### context-engine-vscode.src.extension.activate (lines 12-44)
```typescript
async function activate(context: vscode.ExtensionContext) {
  // Output Channel
  outputChannel = vscode.window.createOutputChannel('Context Engine');
  context.subscriptions.push(outputChannel);

  // Status Bar
  statusBar = new StatusBarProvider(context);

  console.log('AI Context Generator is now active!');

  // CLI Installer Check
  const isInstalled = await checkCliInstallation();
  if (isInstalled) {
    outputChannel.appendLine('✓ Context Engine CLI detected and ready.');
    
    // Initial State Check
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (workspaceFolders) {
      const dbPath = path.join(workspaceFolders[0].uri.fsPath, '.context-engine');
      try {
        await vscode.workspace.fs.stat(vscode.Uri.file(dbPath));
        statusBar.updateState('Ready');
      } catch {
        statusBar.updateState('Not Indexed');
      }
    }
  }

  // Register All Commands
  await registerIndexProject(context);
  await registerGenerateContext(context);
  await registerQueryContext(context);
}
```

### context-engine-vscode.src.extension.getStatusBar (lines 50-52)
```typescript
function getStatusBar(): StatusBarProvider {
  return statusBar;
}
```

### context-engine-vscode.src.extension.deactivate (lines 54-54)
```typescript
function deactivate() {}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
```

## File: src/git/gitContext.ts

### src.git.gitContext.getRecentChanges (lines 6-14)
```typescript
function getRecentChanges(limit: number = 20): string[] {
  try {
    const output = execSync(`git log -n ${limit} --name-only --pretty=format:`, { encoding: "utf-8" });
    const files = output.split("\n").map(f => f.trim()).filter(Boolean);
    return Array.from(new Set(files));
  } catch (error) {
    return [];
  }
}
```


