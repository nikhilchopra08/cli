import { Command } from "commander";
import path from "node:path";
import chalk from "chalk";
import Database from "better-sqlite3";
import { generateFullContext } from "../../generator/fileGenerator.js";
import { loadConfig } from "../../utils/configLoader.js";
import { countTokens } from "../../utils/tokenCounter.js";

export function registerGenerateCommand(program: Command) {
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
