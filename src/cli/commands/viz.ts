import { Command } from "commander";
import path from "node:path";
import chalk from "chalk";
import fs from "node:fs/promises";
import Database from "better-sqlite3";

export function registerVizCommand(program: Command) {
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
