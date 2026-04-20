import * as vscode from 'vscode';
import { runEngine } from '../engine/runner.js';
import { getOutputChannel } from '../extension.js';
import * as path from 'node:path';

/**
 * Command: context-engine.generate
 * Runs the generate process and opens the resulting file.
 */
export async function registerGenerateContext(context: vscode.ExtensionContext) {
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
