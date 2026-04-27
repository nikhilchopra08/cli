import { Command } from "commander";
import path from "node:path";
import fs from "node:fs/promises";
import Database from "better-sqlite3";
import { retrieveContext } from "../../retrieval/queryEngine.js";
import { loadConfig } from "../../utils/configLoader.js";

export function registerQueryCommand(program: Command) {
  program
    .command("query <query>")
    .description("Retrieve relevant context for a query")
    .option("--file <path>", "Anchor retrieval to a specific file")
    .option("--budget <tokens>", "Token budget for assembled context", "16000")
    .option("--top-k <n>", "Number of vector search candidates", "20")
    .option("--format <fmt>", "Output format: text or json", "text")
    .option("--output <path>", "Save context to a file")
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
          const output = JSON.stringify({ query, context });
          if (options.output) {
            await fs.writeFile(options.output, output, "utf-8");
            process.stderr.write(`✓ Saved to ${options.output}\n`);
          } else {
            console.log(output);
          }
        } else {
          if (options.output) {
            await fs.writeFile(options.output, context, "utf-8");
            process.stderr.write(`✓ Saved to ${options.output}\n`);
          } else {
            console.log(context);
          }
        }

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
      } catch (error) {
        process.stderr.write(`Query failed: ${error}\n`);
        process.exit(1);
      }
    });
}
