import { Command } from "commander";
import path from "node:path";
import chalk from "chalk";
import chokidar from "chokidar";
import { walkProject } from "../../walker/fileWalker.js";
import { chunkFile } from "../../parser/chunker.js";
import { GraphStore } from "../../graph/graphStore.js";
import { SymbolTable } from "../../graph/symbolTable.js";

export function registerWatchCommand(program: Command) {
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
