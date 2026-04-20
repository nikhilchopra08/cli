import Database from "better-sqlite3";
import { retrieveContext } from "../src/retrieval/queryEngine.js";
import { loadConfig } from "../src/utils/configLoader.js";
import chalk from "chalk";

interface GoldenQuery {
  query: string;
  expectedChunkIds: string[];
}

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

runEval().catch(console.error);
