import fs from "node:fs/promises";
import path from "node:path";

export interface AppConfig {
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

export async function loadConfig(rootDir: string): Promise<AppConfig> {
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

export async function saveApiKey(rootDir: string, apiKey: string) {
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
