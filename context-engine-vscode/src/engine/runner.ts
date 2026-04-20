import { spawn } from "node:child_process";
import * as vscode from "vscode";
import * as path from "node:path";
import { exec } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(exec);

export interface RunResult {
  stdout: string;
  stderr: string;
}

/**
 * Executes the context-engine CLI and returns the results.
 * Streams stderr to an optional callback for real-time progress.
 */
export async function runEngine(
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

/**
 * Resolves the path to the CLI binary.
 * Order: VS Code Settings > System PATH > Local node_modules
 */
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

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(vscode.Uri.file(filePath));
    return true;
  } catch {
    return false;
  }
}
