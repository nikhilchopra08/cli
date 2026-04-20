import * as vscode from 'vscode';
import { runEngine } from '../engine/runner.js';
import { getOutputChannel } from '../extension.js';

/**
 * Command: context-engine.index
 * Runs the indexing process. Supports targeting a specific folder (from explorer menu).
 */
export async function registerIndexProject(context: vscode.ExtensionContext) {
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
