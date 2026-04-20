import * as vscode from 'vscode';
import { checkCliInstallation } from './engine/installer.js';
import { registerIndexProject } from './commands/indexProject.js';
import { registerGenerateContext } from './commands/generateContext.js';
import { registerQueryContext } from './commands/queryContext.js';
import { StatusBarProvider } from './providers/statusBar.js';
import * as path from 'node:path';

let outputChannel: vscode.OutputChannel;
let statusBar: StatusBarProvider;

export async function activate(context: vscode.ExtensionContext) {
  // Output Channel
  outputChannel = vscode.window.createOutputChannel('Context Engine');
  context.subscriptions.push(outputChannel);

  // Status Bar
  statusBar = new StatusBarProvider(context);

  console.log('AI Context Generator is now active!');

  // CLI Installer Check
  const isInstalled = await checkCliInstallation();
  if (isInstalled) {
    outputChannel.appendLine('✓ Context Engine CLI detected and ready.');
    
    // Initial State Check
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (workspaceFolders) {
      const dbPath = path.join(workspaceFolders[0].uri.fsPath, '.context-engine');
      try {
        await vscode.workspace.fs.stat(vscode.Uri.file(dbPath));
        statusBar.updateState('Ready');
      } catch {
        statusBar.updateState('Not Indexed');
      }
    }
  }

  // Register All Commands
  await registerIndexProject(context);
  await registerGenerateContext(context);
  await registerQueryContext(context);
}

export function getOutputChannel(): vscode.OutputChannel {
	return outputChannel;
}

export function getStatusBar(): StatusBarProvider {
  return statusBar;
}

export function deactivate() {}
