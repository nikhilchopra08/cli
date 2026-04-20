import * as vscode from 'vscode';
import { runEngine } from '../engine/runner.js';
import { getOutputChannel } from '../extension.js';
import { ContextPanel } from '../providers/contextPanel.js';

/**
 * Command: context-engine.query
 * Handles text selection or input box queries with anchor file awareness.
 */
export async function registerQueryContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.query', async () => {
    const editor = vscode.window.activeTextEditor;
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    // 1. Get query text (selection or input box)
    let query = editor?.document.getText(editor.selection);
    if (!query || query.trim() === '') {
      query = await vscode.window.showInputBox({
        prompt: 'Enter your code query',
        placeHolder: 'e.g., How is auth handled?'
      });
    }

    if (!query) return;

    // 2. Determine anchor file (current file)
    const activeFile = editor?.document.uri.fsPath;
    const args = ['query', query];
    if (activeFile) {
      args.push('--file', activeFile);
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Querying Context...",
    }, async () => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });

        // 3. Handle result options
        const action = await vscode.window.showQuickPick(
          ['Copy to Clipboard', 'Open in Panel', 'Insert at Cursor'],
          { placeHolder: 'Query complete! What would you like to do?' }
        );

        if (action === 'Copy to Clipboard') {
          await vscode.env.clipboard.writeText(result.stdout);
          vscode.window.showInformationMessage('Context copied to clipboard.');
        } else if (action === 'Open in Panel') {
          ContextPanel.show(result.stdout);
        } else if (action === 'Insert at Cursor' && editor) {
          editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, result.stdout);
          });
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Query failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
