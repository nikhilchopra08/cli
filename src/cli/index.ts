#!/usr/bin/env node
import "dotenv/config";
import { Command } from "commander";
import fs from "node:fs/promises";
import { registerIndexCommand } from "./commands/index.js";
import { registerGenerateCommand } from "./commands/generate.js";
import { registerQueryCommand } from "./commands/query.js";
import { registerWatchCommand } from "./commands/watch.js";
import { registerVizCommand } from "./commands/viz.js";

const pkg = JSON.parse(await fs.readFile(new URL("../../package.json", import.meta.url), "utf-8"));

const program = new Command();

program
  .name("context-engine")
  .description("AI Context Generator for large codebases");

program.version(pkg.version || "1.0.0");
program.option("--api-key <key>", "Gemini API key");

// Register commands
registerIndexCommand(program);
registerGenerateCommand(program);
registerQueryCommand(program);
registerWatchCommand(program);
registerVizCommand(program);

program.parse(process.argv);
