import * as vscode from 'vscode';
import * as path from 'node:path';

export class StatusBarProvider {
  private _statusBarItem: vscode.StatusBarItem;

  constructor(context: vscode.ExtensionContext) {
    this._statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    this._statusBarItem.command = 'context-engine.index';
    context.subscriptions.push(this._statusBarItem);
    
    this.updateState('Not Indexed');
    this._setupWatcher();
  }

  public updateState(state: 'Ready' | 'Stale' | 'Not Indexed') {
    switch (state) {
      case 'Ready':
        this._statusBarItem.text = `$(database) Context Engine: Ready`;
        this._statusBarItem.tooltip = 'Project is indexed and up to date';
        this._statusBarItem.backgroundColor = undefined;
        break;
      case 'Stale':
        this._statusBarItem.text = `$(warning) Context Engine: Stale`;
        this._statusBarItem.tooltip = 'Files have changed. Click to re-index.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        break;
      case 'Not Indexed':
        this._statusBarItem.text = `$(x) Context Engine: Not Indexed`;
        this._statusBarItem.tooltip = 'No index found. Click to index project.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        break;
    }
    this._statusBarItem.show();
  }

  private _setupWatcher() {
    const watcher = vscode.workspace.createFileSystemWatcher('**/*.{ts,js,py,rs}');
    
    watcher.onDidChange(() => this.updateState('Stale'));
    watcher.onDidCreate(() => this.updateState('Stale'));
    watcher.onDidDelete(() => this.updateState('Stale'));
  }
}
