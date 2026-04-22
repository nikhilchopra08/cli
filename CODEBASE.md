# Project Context

## File: context-engine-vscode/src/commands/generateContext.ts

### context-engine-vscode.src.commands.generateContext.registerGenerateContext (lines 10-43)
```typescript
async function registerGenerateContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.generate', async (uri?: vscode.Uri) => {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = uri ? uri.fsPath : workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Generating Context File...",
    }, async () => {
      try {
        const result = await runEngine(['generate'], rootDir, (line) => {
          outputChannel.append(line);
        });

        // Open the generated file
        const outputPath = path.join(rootDir, 'CODEBASE.md');
        const doc = await vscode.workspace.openTextDocument(outputPath);
        await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);

        if (result.stderr.includes('compact mode')) {
          vscode.window.showWarningMessage('Context generated in compact mode. Try indexing with embeddings for more detail.');
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Generation failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/commands/indexProject.ts

### context-engine-vscode.src.commands.indexProject.registerIndexProject (lines 9-55)
```typescript
async function registerIndexProject(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.index', async (uriOrOptions?: vscode.Uri | { withEmbeddings?: boolean }) => {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
      vscode.window.showErrorMessage('No workspace folder open.');
      return;
    }

    // Determine targeting: either the right-clicked folder or the workspace root
    let rootDir = workspaceFolders[0].uri.fsPath;
    let withEmbeddings = false;

    if (uriOrOptions instanceof vscode.Uri) {
      rootDir = uriOrOptions.fsPath;
    } else if (uriOrOptions && typeof uriOrOptions === 'object' && 'withEmbeddings' in uriOrOptions) {
      withEmbeddings = !!uriOrOptions.withEmbeddings;
    }

    const outputChannel = getOutputChannel();
    const args = ['index'];
    if (withEmbeddings) {
      args.push('--with-embeddings');
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: withEmbeddings ? "Indexing with Embeddings..." : "Indexing Folder...",
      cancellable: false
    }, async (progress) => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });
        vscode.window.showInformationMessage('✓ Indexing complete.');
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Indexing failed: ${error.message}`);
      }
    });
  });

  const disposableEmbeddings = vscode.commands.registerCommand('context-engine.indexWithEmbeddings', () => {
    return vscode.commands.executeCommand('context-engine.index', { withEmbeddings: true });
  });

  context.subscriptions.push(disposable, disposableEmbeddings);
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

## File: context-engine-vscode/src/engine/installer.ts

### context-engine-vscode.src.engine.installer.checkCliInstallation (lines 8-33)
```typescript
async function checkCliInstallation(): Promise<boolean> {
    try {
        // Run help to check if binary is accessible
        await runEngine(['--help'], process.cwd());
        return true;
    } catch (error) {
        const installAction = 'Install Now';
        const setPathAction = 'Set Path';
        
        const result = await vscode.window.showErrorMessage(
            'Context Engine CLI not found. Please install it globally or set the executable path in settings.',
            installAction,
            setPathAction
        );

        if (result === installAction) {
            const terminal = vscode.window.createTerminal('Install Context Engine');
            terminal.show();
            terminal.sendText('npm install -g context-engine');
        } else if (result === setPathAction) {
            vscode.commands.executeCommand('workbench.action.openSettings', 'context-engine.cliPath');
        }
        
        return false;
    }
}
```

## File: context-engine-vscode/src/engine/runner.ts

### context-engine-vscode.src.engine.runner.execAsync (lines 7-7)
```typescript
const execAsync = promisify(exec);
```

### context-engine-vscode.src.engine.runner.RunResult (lines 9-12)
```typescript
interface RunResult {
  stdout: string;
  stderr: string;
}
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

## File: context-engine-vscode/src/extension.ts

### context-engine-vscode.src.extension.outputChannel (lines 9-9)
```typescript
let outputChannel: vscode.OutputChannel;
```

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

### context-engine-vscode.src.extension.getOutputChannel (lines 46-48)
```typescript
function getOutputChannel(): vscode.OutputChannel {
	return outputChannel;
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

### context-engine-vscode.src.providers.contextPanel.ContextPanel._panel (lines 5-5)
```typescript
private readonly _panel: vscode.WebviewPanel
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._disposables (lines 6-6)
```typescript
private _disposables: vscode.Disposable[] = []
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.constructor (lines 8-13)
```typescript
private constructor(panel: vscode.WebviewPanel, context: string) {
    this._panel = panel;
    this._update(context);

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
  }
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

### context-engine-vscode.src.providers.contextPanel.ContextPanel._update (lines 39-41)
```typescript
private _update(context: string) {
    this._panel.webview.html = this._getHtmlForWebview(context);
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

### context-engine-vscode.src.providers.contextPanel.ContextPanel._getHtmlForWebview (lines 54-118)
```typescript
private _getHtmlForWebview(content: string) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: var(--vscode-font-family);
            color: var(--vscode-editor-foreground);
            background-color: var(--vscode-editor-background);
            padding: 20px;
            line-height: 1.6;
          }
          pre {
            background-color: var(--vscode-textPreformat-background);
            color: var(--vscode-textPreformat-foreground);
            padding: 15px;
            border-radius: 6px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
          }
          .toolbar {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            position: sticky;
            top: 0;
            background: var(--vscode-editor-background);
            padding: 10px 0;
            border-bottom: 1px solid var(--vscode-panel-border);
          }
          button {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 6px 12px;
            cursor: pointer;
            border-radius: 2px;
          }
          button:hover {
            background: var(--vscode-button-hoverBackground);
          }
        </style>
      </head>
      <body>
        <div class="toolbar">
          <button onclick="copyContent()">Copy All</button>
        </div>
        <pre id="content">${content}</pre>
        <script>
          const vscode = acquireVsCodeApi();
          function copyContent() {
            const text = document.getElementById('content').innerText;
            navigator.clipboard.writeText(text);
            // Optionally notify VS Code
          }
        </script>
      </body>
      </html>
    `;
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

### context-engine-vscode.src.providers.statusBar.StatusBarProvider.constructor (lines 7-14)
```typescript
constructor(context: vscode.ExtensionContext) {
    this._statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    this._statusBarItem.command = 'context-engine.index';
    context.subscriptions.push(this._statusBarItem);
    
    this.updateState('Not Indexed');
    this._setupWatcher();
  }
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider.updateState (lines 16-35)
```typescript
public updateState(state: 'Ready' | 'Stale' | 'Not Indexed') {
    switch (state) {
      case 'Ready':
        this._statusBarItem.text = `$(database) Context Engine: Ready`;
        this._statusBarItem.tooltip = 'Project is indexed and up to date';
        this._statusBarItem.backgroundColor = undefined;
        break;
      case 'Stale':
        this._statusBarItem.text = `$(warning) Context Engine: Stale`;
        this._statusBarItem.tooltip = 'Files have changed. Click to re-index.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        break;
      case 'Not Indexed':
        this._statusBarItem.text = `$(x) Context Engine: Not Indexed`;
        this._statusBarItem.tooltip = 'No index found. Click to index project.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        break;
    }
    this._statusBarItem.show();
  }
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._setupWatcher (lines 37-43)
```typescript
private _setupWatcher() {
    const watcher = vscode.workspace.createFileSystemWatcher('**/*.{ts,js,py,rs}');
    
    watcher.onDidChange(() => this.updateState('Stale'));
    watcher.onDidCreate(() => this.updateState('Stale'));
    watcher.onDidDelete(() => this.updateState('Stale'));
  }
```

## File: scratch/listModels.ts

### scratch.listModels.genAI (lines 4-4)
```typescript
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
```

### scratch.listModels.listModels (lines 6-14)
```typescript
async function listModels() {
  const models = await genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy model to get list
  // Wait, the SDK doesn't have a direct listModels method on the client instance the same way Python does.
  // We use the REST API or the generativeAI object's fetch method.
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}
```

## File: scratch/testChunker.ts

### scratch.testChunker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testChunker.exampleFile (lines 6-11)
```typescript
const exampleFile = {
  absolutePath: path.resolve(__dirname, "../scratch/testClass.ts"),
  relativePath: "scratch/testClass.ts",
  language: "typescript",
  hash: "dummy",
};
```

### scratch.testChunker.test (lines 13-24)
```typescript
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

### scratch.testClass.standalone (lines 18-20)
```typescript
function standalone() {
  return "hello";
}
```

## File: scratch/testGrammars.ts

### scratch.testGrammars.parser (lines 9-9)
```typescript
const parser = new Parser();
```

## File: scratch/testHNSW.ts

### scratch.testHNSW.index (lines 4-4)
```typescript
const index = new hnswlib.HierarchicalNSW("ip", 768);
```

### scratch.testHNSW.v1 (lines 8-8)
```typescript
const v1 = new Array(768).fill(0).map(() => Math.random());
```

## File: scratch/testProject.ts

### scratch.testProject.__dirname (lines 11-11)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testProject.rootDir (lines 14-16)
```typescript
const rootDir = process.argv[2] 
  ? path.resolve(process.argv[2]) 
  : path.resolve(__dirname, "..");
```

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

## File: scratch/testWalker.ts

### scratch.testWalker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testWalker.rootDir (lines 6-6)
```typescript
const rootDir = path.resolve(__dirname, "..");
```

### scratch.testWalker.test (lines 8-15)
```typescript
async function test() {
  console.log(`Walking project in ${rootDir}...`);
  const files = await walkProject(rootDir);
  console.log(`Found ${files.length} new/changed source files:`);
  files.forEach(f => {
    console.log(` - [${f.language}] ${f.relativePath} (${f.hash})`);
  });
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

## File: src/cli/commands/viz.ts

### src.cli.commands.viz.registerVizCommand (lines 7-98)
```typescript
function registerVizCommand(program: Command) {
  program
    .command("viz [rootDir]")
    .description("Generate a high-level architectural diagram")
    .option("--output <path>", "Output file path (default: ARCHITECTURE.md or .html)")
    .option("--html", "Generate a standalone HTML visualization")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const isHtml = options.html;
      const defaultExt = isHtml ? "html" : "md";
      const outputPath = path.join(rootDir, options.output || `ARCHITECTURE.${defaultExt}`);

      if (!(await fs.access(dbPath).then(() => true).catch(() => false))) {
        console.error(chalk.red("Error: Graph database not found. Run 'index' first."));
        process.exit(1);
      }

      const db = new Database(dbPath);
      console.error(chalk.cyan("Generating architectural visualization..."));

      const files = db.prepare("SELECT DISTINCT file_path FROM chunks").all() as { file_path: string }[];
      
      const fileEdges = db.prepare(`
        SELECT DISTINCT 
          c1.file_path as from_file, 
          c2.file_path as to_file
        FROM edges e
        JOIN chunks c1 ON e.from_chunk_id = c1.id
        JOIN chunks c2 ON e.to_chunk_id = c2.id
        WHERE c1.file_path != c2.file_path
      `).all() as { from_file: string; to_file: string }[];

      let mermaidText = "graph LR\n";
      mermaidText += "    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px,color:#333,font-size:12px;\n";
      mermaidText += "    classDef source fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#01579b,font-weight:bold;\n";
      mermaidText += "    classDef component fill:#fff3e0,stroke:#e65100,stroke-width:2px,color:#e65100;\n\n";

      const fileIdMap = new Map<string, string>();
      files.forEach((f, i) => {
        const id = `file_${i}`;
        fileIdMap.set(f.file_path, id);
        let style = ":::source";
        if (f.file_path.includes("component") || f.file_path.includes("ui")) style = ":::component";
        mermaidText += `    ${id}["${f.file_path}"]${style}\n`;
      });

      fileEdges.forEach(edge => {
        const fromId = fileIdMap.get(edge.from_file);
        const toId = fileIdMap.get(edge.to_file);
        if (fromId && toId) {
          mermaidText += `    ${fromId} --> ${toId}\n`;
        }
      });

      let finalOutput = "";
      if (isHtml) {
        finalOutput = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Codebase Architecture - ${path.basename(rootDir)}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f8f9fa; margin: 0; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        h1 { color: #2d3436; text-align: center; margin-bottom: 40px; }
        .mermaid { display: flex; justify-content: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Project Architecture</h1>
        <pre class="mermaid">
${mermaidText}
        </pre>
    </div>
    <script type="module">
        import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
        mermaid.initialize({ startOnLoad: true, theme: 'neutral' });
    </script>
</body>
</html>`;
      } else {
        finalOutput = `# Project Architecture\n\n\`\`\`mermaid\n${mermaidText}\`\`\``;
      }

      await fs.writeFile(outputPath, finalOutput, "utf-8");
      console.error(chalk.green(`✓ Visualization generated to ${outputPath}`));
    });
}
```

## File: src/cli/commands/watch.ts

### src.cli.commands.watch.registerWatchCommand (lines 10-46)
```typescript
function registerWatchCommand(program: Command) {
  program
    .command("watch [rootDir]")
    .description("Watch the project and re-index on changes")
    .option("--with-embeddings", "Update embeddings on file changes")
    .option("--regen-threshold <n>", "Changed files to trigger regen", "5")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      console.error(chalk.cyan(`Watching ${rootDir} for changes...`));

      const watcher = chokidar.watch(rootDir, {
        ignored: /node_modules|\.git|\.next|dist|build|out/,
        persistent: true,
        ignoreInitial: true,
      });

      let changedCount = 0;
      const threshold = parseInt(options.regenThreshold);

      watcher.on("change", async (filePath) => {
        const relativePath = path.relative(rootDir, filePath);
        console.error(chalk.dim(`File changed: ${relativePath}`));
        
        // Quick re-index logic
        // For simplicity in this CLI stub, we just log it.
        // In a real implementation we'd call the index logic for this single file.
        changedCount++;
        
        if (changedCount >= threshold) {
          console.error(chalk.yellow(`Threshold reached (${threshold} files). Recommendation: Run 'generate' command.`));
          changedCount = 0;
        }
      });

      watcher.on("error", (error) => console.error(chalk.red(`Watcher error: ${error}`)));
    });
}
```

## File: src/cli/index.ts

### src.cli.index.pkg (lines 11-11)
```typescript
const pkg = JSON.parse(await fs.readFile(new URL("../../package.json", import.meta.url), "utf-8"));
```

### src.cli.index.program (lines 13-13)
```typescript
const program = new Command();
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.genAI (lines 5-5)
```typescript
let genAI: GoogleGenerativeAI | null = null;
```

### src.embeddings.geminiClient.model (lines 6-6)
```typescript
let model: GenerativeModel | null = null;
```

### src.embeddings.geminiClient.getClient (lines 8-15)
```typescript
function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!genAI || !model) {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });
  }
  return { genAI, model };
}
```

### src.embeddings.geminiClient.retryWithBackoff (lines 18-29)
```typescript
async function retryWithBackoff<T>(fn: () => Promise<T>, retries = 3, delay = 2000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.status >= 500)) {
      console.warn(`Gemini API error ${error.status}. Retrying in ${delay / 1000}s...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryWithBackoff(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}
```

### src.embeddings.geminiClient.requestTimestamps (lines 32-32)
```typescript
let requestTimestamps: number[] = [];
```

### src.embeddings.geminiClient.rateLimit (lines 34-49)
```typescript
async function rateLimit() {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter(t => now - t < 60000);

  if (requestTimestamps.length >= 100) {
    const oldest = requestTimestamps[0]!;
    const waitTime = 60000 - (now - oldest);
    if (waitTime > 0) {
      console.log(`Rate limit reached. Sleeping for ${Math.ceil(waitTime / 1000)}s...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    return rateLimit();
  }

  requestTimestamps.push(Date.now());
}
```

### src.embeddings.geminiClient.normalize (lines 51-55)
```typescript
function normalize(vector: number[]): number[] {
  const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (norm === 0) return vector;
  return vector.map(val => val / norm);
}
```

### src.embeddings.geminiClient.embedChunks (lines 57-89)
```typescript
async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const { model } = getClient();
  const results: EmbeddedChunk[] = [];
  const batchSize = 100;

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    await rateLimit();

    try {
      const response = await retryWithBackoff(() => model.batchEmbedContents({
        requests: batch.map(chunk => ({
          content: { role: "user", parts: [{ text: chunk.rawText }] },
          taskType: "RETRIEVAL_DOCUMENT" as any,
          title: chunk.fqn,
        })),
      }));

      if (response.embeddings) {
        response.embeddings.forEach((emb, index) => {
          results.push({
            chunkId: batch[index]!.id,
            vector: normalize(emb.values),
          });
        });
      }
    } catch (error) {
      console.error("Embedding batch failed comprehensively:", error);
    }
  }

  return results;
}
```

### src.embeddings.geminiClient.EmbeddedChunk (lines 91-94)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

### src.embeddings.geminiClient.embedQuery (lines 96-106)
```typescript
async function embedQuery(query: string): Promise<number[]> {
  const { model } = getClient();
  await rateLimit();

  const response = await retryWithBackoff(() => model.embedContent({
    content: { role: "user", parts: [{ text: query }] },
    taskType: "RETRIEVAL_QUERY" as any,
  }));

  return normalize(response.embedding.values);
}
```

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

### src.embeddings.hnswIndex.VectorStore.index (lines 15-15)
```typescript
private index: hnswlib.HierarchicalNSW
```

### src.embeddings.hnswIndex.VectorStore.meta (lines 16-16)
```typescript
private meta: VectorMeta
```

### src.embeddings.hnswIndex.VectorStore.indexPath (lines 17-17)
```typescript
private indexPath: string
```

### src.embeddings.hnswIndex.VectorStore.metaPath (lines 18-18)
```typescript
private metaPath: string
```

### src.embeddings.hnswIndex.VectorStore.constructor (lines 20-30)
```typescript
constructor(maxElements: number = 1000000, rootDir: string = ".") {
    this.indexPath = path.join(rootDir, ".context-engine/vectors.bin");
    this.metaPath = path.join(rootDir, ".context-engine/vectors_meta.json");
    
    this.index = new hnswlib.HierarchicalNSW("ip", DIMENSION);
    this.meta = {
      labels: {},
      chunkIdToLabel: {},
      nextLabel: 0,
    };
  }
```

### src.embeddings.hnswIndex.VectorStore.init (lines 35-48)
```typescript
public async init() {
    try {
      if (await this.exists(this.indexPath)) {
        await this.index.readIndex(this.indexPath);
        const metaContent = await fs.readFile(this.metaPath, "utf-8");
        this.meta = JSON.parse(metaContent);
      } else {
        this.index.initIndex(1000000);
      }
    } catch (error) {
      console.warn("Failed to load existing index, initializing new one.", error);
      this.index.initIndex(1000000);
    }
  }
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

### src.embeddings.hnswIndex.VectorStore.addChunks (lines 62-75)
```typescript
public async addChunks(embeddedChunks: EmbeddedChunk[]) {
    for (const ec of embeddedChunks) {
      if (this.meta.chunkIdToLabel[ec.chunkId] !== undefined) {
        const oldLabel = this.meta.chunkIdToLabel[ec.chunkId]!;
        this.index.markDelete(oldLabel);
      }

      const label = this.meta.nextLabel++;
      this.index.addPoint(ec.vector, label);
      
      this.meta.labels[label] = ec.chunkId;
      this.meta.chunkIdToLabel[ec.chunkId] = label;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.removeChunks (lines 77-86)
```typescript
public removeChunks(chunkIds: string[]) {
    for (const id of chunkIds) {
      const label = this.meta.chunkIdToLabel[id];
      if (label !== undefined) {
        this.index.markDelete(label);
        delete this.meta.labels[label];
        delete this.meta.chunkIdToLabel[id];
      }
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.save (lines 88-94)
```typescript
public async save() {
    const dir = path.dirname(this.indexPath);
    await fs.mkdir(dir, { recursive: true });
    
    await this.index.writeIndex(this.indexPath);
    await fs.writeFile(this.metaPath, JSON.stringify(this.meta, null, 2), "utf-8");
  }
```

### src.embeddings.hnswIndex.VectorStore.search (lines 96-105)
```typescript
public search(queryVector: number[], k: number = 10) {
    if (this.meta.nextLabel === 0) {
      return [];
    }
    const results = this.index.searchKnn(queryVector, k);
    return results.neighbors.map((label, i) => ({
      chunkId: this.meta.labels[label],
      score: results.distances[i],
    }));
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

### src.graph.edgeResolver.EdgeResolver.resolveRef (lines 45-69)
```typescript
private resolveRef(ref: UnresolvedRef, fromChunk: Chunk, globalShortNameMap: Map<string, string[]>): string | null {
    const raw = ref.rawReference;

    // 1. Imports (Placeholder: for now we skip complex import resolution)
    
    // 2. Per-file symbol table (internal short name match)
    const fileMap = this.symbolTable.perFileTable.get(fromChunk.filePath);
    if (fileMap && fileMap.has(raw)) {
      return fileMap.get(raw)!;
    }

    // 3. Global symbol table (direct FQN match)
    const globalMeta = this.symbolTable.globalTable.get(raw);
    if (globalMeta) {
      return globalMeta.chunkId;
    }

    // 4. Globally unique short name match
    const matches = globalShortNameMap.get(raw);
    if (matches && matches.length === 1) {
      return matches[0]!;
    }

    return null;
  }
```

## File: src/graph/graphStore.ts

### src.graph.graphStore.GraphStore (lines 6-135)
```typescript
Class: GraphStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.graphStore.GraphStore.db (lines 7-7)
```typescript
private db: Database.Database
```

### src.graph.graphStore.GraphStore.constructor (lines 9-16)
```typescript
constructor(dbPath: string = ".context-engine/graph.db") {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    this.db = new Database(dbPath);
    this.init();
  }
```

### src.graph.graphStore.GraphStore.init (lines 18-55)
```typescript
private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS chunks (
        id TEXT PRIMARY KEY,
        fqn TEXT,
        short_name TEXT,
        chunk_type TEXT,
        chunk_level TEXT,
        parent_id TEXT,
        file_path TEXT,
        start_line INTEGER,
        end_line INTEGER,
        raw_text TEXT,
        docstring TEXT,
        exported INTEGER,
        language TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_chunks_file_path ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_parent_id ON chunks(parent_id);

      CREATE TABLE IF NOT EXISTS edges (
        from_chunk_id TEXT NOT NULL,
        to_chunk_id TEXT NOT NULL,
        edge_type TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS unresolved_refs (
        chunk_id TEXT NOT NULL,
        raw_reference TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_file ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_edges_from ON edges(from_chunk_id);
      CREATE INDEX IF NOT EXISTS idx_edges_to ON edges(to_chunk_id);
    `);
  }
```

### src.graph.graphStore.GraphStore.clear (lines 60-62)
```typescript
public clear() {
    this.db.exec("DELETE FROM chunks; DELETE FROM edges; DELETE FROM unresolved_refs;");
  }
```

### src.graph.graphStore.GraphStore.insertChunks (lines 67-94)
```typescript
public insertChunks(chunks: Chunk[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO chunks (id, fqn, short_name, chunk_type, chunk_level, parent_id, file_path, start_line, end_line, raw_text, docstring, exported, language)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Chunk[]) => {
      for (const item of items) {
        insert.run(
          item.id,
          item.fqn,
          item.shortName,
          item.chunkType,
          item.chunkLevel,
          item.parentId,
          item.filePath,
          item.startLine,
          item.endLine,
          item.rawText,
          item.docstring,
          item.exported ? 1 : 0,
          item.language
        );
      }
    });

    transaction(chunks);
  }
```

### src.graph.graphStore.GraphStore.insertEdges (lines 99-112)
```typescript
public insertEdges(edges: Edge[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO edges (from_chunk_id, to_chunk_id, edge_type)
      VALUES (?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Edge[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.toChunkId, item.edgeType);
      }
    });

    transaction(edges);
  }
```

### src.graph.graphStore.GraphStore.insertUnresolvedRefs (lines 117-130)
```typescript
public insertUnresolvedRefs(refs: UnresolvedRef[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO unresolved_refs (chunk_id, raw_reference)
      VALUES (?, ?)
    `);

    const transaction = this.db.transaction((items: UnresolvedRef[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.rawReference);
      }
    });

    transaction(refs);
  }
```

### src.graph.graphStore.GraphStore.getDb (lines 132-134)
```typescript
public getDb(): Database.Database {
    return this.db;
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

### src.graph.symbolTable.SymbolTable.globalTable (lines 10-10)
```typescript
public globalTable = new Map<string, SymbolMetadata>()
```

### src.graph.symbolTable.SymbolTable.perFileTable (lines 13-13)
```typescript
public perFileTable = new Map<string, Map<string, string>>()
```

### src.graph.symbolTable.SymbolTable.addChunk (lines 18-31)
```typescript
public addChunk(chunk: Chunk) {
    // Add to global table
    this.globalTable.set(chunk.fqn, {
      chunkId: chunk.id,
      filePath: chunk.filePath,
    });

    // Add to per-file table
    if (!this.perFileTable.has(chunk.filePath)) {
      this.perFileTable.set(chunk.filePath, new Map<string, string>());
    }
    const fileMap = this.perFileTable.get(chunk.filePath)!;
    fileMap.set(chunk.shortName, chunk.id);
  }
```

### src.graph.symbolTable.SymbolTable.clear (lines 36-39)
```typescript
public clear() {
    this.globalTable.clear();
    this.perFileTable.clear();
  }
```

## File: src/graph/traversal.ts

### src.graph.traversal.getDependencies (lines 7-47)
```typescript
function getDependencies(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      // Map DB fields to Chunk interface
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get outbound edges
      const dependencies = db.prepare(`
        SELECT to_chunk_id FROM edges 
        WHERE from_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { to_chunk_id: string }[];

      for (const dep of dependencies) {
        if (!visited.has(dep.to_chunk_id)) {
          queue.push({ id: dep.to_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.getDependents (lines 52-91)
```typescript
function getDependents(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get inbound edges
      const dependents = db.prepare(`
        SELECT from_chunk_id FROM edges 
        WHERE to_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { from_chunk_id: string }[];

      for (const dep of dependents) {
        if (!visited.has(dep.from_chunk_id)) {
          queue.push({ id: dep.from_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.mapDbRowToChunk (lines 93-109)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/parser/chunker.ts

### src.parser.chunker.parsers (lines 11-11)
```typescript
const parsers: Record<string, Parser> = {};
```

### src.parser.chunker.getParser (lines 13-37)
```typescript
function getParser(language: string): Parser | null {
  if (parsers[language]) return parsers[language];

  const parser = new Parser();
  try {
    switch (language) {
      case "typescript":
        parser.setLanguage(TS.typescript as any);
        break;
      case "tsx":
        parser.setLanguage(TS.tsx as any);
        break;
      case "python":
        parser.setLanguage(Python as any);
        break;
      default:
        return null;
    }
    parsers[language] = parser;
    return parser;
  } catch (error) {
    console.error(`Failed to load grammar for ${language}:`, error);
    return null;
  }
}
```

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

## File: src/parser/languages/python.ts

### src.parser.languages.python.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.python.PythonDefinition (lines 11-53)
```typescript
const PythonDefinition: LanguageDefinition = {
  name: "python",
  containerTypes: ["class_definition"],
  memberTypes: ["function_definition"], // Inside class, it's a method
  topLevelTypes: [
    "function_definition",
    "import_from_statement",
    "import_statement",
    "expression_statement", // Could be global variables
  ],
  getFQN: (node, parentFQN) => {
    const nameNode = node.childForFieldName("name");
    const name = nameNode ? nameNode.text : "anonymous";
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    // Python docstrings are usually the first string expression in the body
    const body = node.childForFieldName("body");
    if (body) {
      const firstChild = body.child(0);
      if (firstChild && firstChild.type === "expression_statement") {
        const stringNode = firstChild.child(0);
        if (stringNode && stringNode.type === "string") {
          return stringNode.text;
        }
      }
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/languages/typescript.ts

### src.parser.languages.typescript.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.typescript.TypeScriptDefinition (lines 11-65)
```typescript
const TypeScriptDefinition: LanguageDefinition = {
  name: "typescript",
  containerTypes: ["class_declaration"],
  memberTypes: ["method_definition", "public_field_definition"],
  topLevelTypes: [
    "function_declaration",
    "interface_declaration",
    "type_alias_declaration",
    "import_declaration",
    "lexical_declaration",
  ],
  getFQN: (node, parentFQN) => {
    let name = "anonymous";
    if (node.type === "lexical_declaration") {
      // Find the first variable name
      const declarator = node.namedChildren.find((c: any) => c.type === "variable_declarator");
      if (declarator) {
        name = declarator.childForFieldName("name")?.text || "anonymous";
      }
    } else {
      const nameNode = node.childForFieldName("name");
      if (nameNode) name = nameNode.text;
    }

    if (name === "anonymous") {
      name = `anonymous_${node.startPosition.row + 1}`;
    }
    
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    let target = node;
    if (node.parent && node.parent.type === "export_statement") {
      target = node.parent;
    }
    let prev = target.previousNamedSibling;
    if (prev && prev.type === "comment") {
      return prev.text;
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier" || n.type === "type_identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/symbolExtractor.ts

### src.parser.symbolExtractor.getFileFQNPrefix (lines 7-14)
```typescript
function getFileFQNPrefix(relativePath: string): string {
  const parts = relativePath.split(path.sep);
  const fileName = parts.pop() || "";
  const baseName = fileName.replace(/\.[^/.]+$/, ""); // Strip extension
  
  const fqnParts = [...parts, baseName].filter(Boolean);
  return fqnParts.join(".");
}
```

### src.parser.symbolExtractor.buildFQN (lines 19-21)
```typescript
function buildFQN(name: string, parentFQN: string): string {
  return `${parentFQN}.${name}`;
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

### src.retrieval.queryEngine.mapDbRowToChunk (lines 89-105)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/retrieval/scorer.ts

### src.retrieval.scorer.calculateFinalScore (lines 6-15)
```typescript
function calculateFinalScore(
  chunk: ScoredChunk,
  weights: ScoringWeights
): number {
  return (
    (chunk.vectorScore * weights.vector) +
    (chunk.graphProximity * weights.graph) +
    (chunk.gitBoost * weights.git)
  );
}
```

## File: src/types.ts

### src.types.ChunkType (lines 1-7)
```typescript
type ChunkType =
  | "function"
  | "class_container"
  | "method"
  | "interface"
  | "type_definition"
  | "import_block";
```

### src.types.ChunkLevel (lines 9-9)
```typescript
type ChunkLevel = "top_level" | "container" | "member";
```

### src.types.EdgeType (lines 11-11)
```typescript
type EdgeType = "calls" | "imports" | "extends" | "implements";
```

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

### src.types.Edge (lines 29-33)
```typescript
interface Edge {
  fromChunkId: string;
  toChunkId: string;
  edgeType: EdgeType;
}
```

### src.types.UnresolvedRef (lines 35-38)
```typescript
interface UnresolvedRef {
  fromChunkId: string;
  rawReference: string;
}
```

### src.types.ScoredChunk (lines 40-47)
```typescript
interface ScoredChunk {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  graphProximity: number;
  gitBoost: number;
  alwaysInclude: boolean;      // true for parent containers of retrieved members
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

### src.types.ScoringWeights (lines 60-64)
```typescript
interface ScoringWeights {
  vector: number;
  graph: number;
  git: number;
}
```

### src.types.QueryOptions (lines 66-71)
```typescript
interface QueryOptions {
  tokenBudget: number;
  topK: number;
  anchorFile?: string;
  weights: ScoringWeights;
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

### src.utils.configLoader.saveApiKey (lines 46-61)
```typescript
async function saveApiKey(rootDir: string, apiKey: string) {
  const configPath = path.join(rootDir, ".context-engine.json");
  const dir = path.dirname(configPath);
  if (!(await fs.access(dir).then(() => true).catch(() => false))) {
    await fs.mkdir(dir, { recursive: true });
  }

  let config: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    config = JSON.parse(content);
  } catch {}

  config.apiKey = apiKey;
  await fs.writeFile(configPath, JSON.stringify(config, null, 2), "utf-8");
}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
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

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.DEFAULT_IGNORE (lines 9-40)
```typescript
const DEFAULT_IGNORE = [
  "**/.git/**",
  "**/node_modules/**",
  "**/.next/**",
  "**/.vercel/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/build/**",
  "**/out/**",
  "**/coverage/**",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lock",
  "**/*.lock",
  "**/*.bin",
  "**/*.exe",
  "**/*.dll",
  "**/*.so",
  "**/*.dylib",
  "**/*.pyc",
  "**/*.png",
  "**/*.jpg",
  "**/*.jpeg",
  "**/*.gif",
  "**/*.svg",
  "**/*.ico",
  "**/*.woff",
  "**/*.woff2",
  "**/*.ttf",
  "**/*.eot",
];
```

### src.walker.fileWalker.MANIFEST_PATH (lines 42-42)
```typescript
const MANIFEST_PATH = ".context-engine/manifest.json";
```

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

## File: src/walker/languageDetector.ts

### src.walker.languageDetector.LANGUAGE_MAP (lines 4-17)
```typescript
const LANGUAGE_MAP: Record<string, string> = {
  ".ts": "typescript",
  ".tsx": "tsx",
  ".js": "javascript",
  ".jsx": "javascript",
  ".py": "python",
  ".rs": "rust",
  ".go": "go",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".rb": "ruby",
  ".php": "php",
};
```

### src.walker.languageDetector.detectLanguage (lines 23-33)
```typescript
function detectLanguage(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();
  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    return null;
  }

  return lang;
}
```

