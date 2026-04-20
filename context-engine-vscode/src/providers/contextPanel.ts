import * as vscode from 'vscode';

export class ContextPanel {
  public static currentPanel: ContextPanel | undefined;
  private readonly _panel: vscode.WebviewPanel;
  private _disposables: vscode.Disposable[] = [];

  private constructor(panel: vscode.WebviewPanel, context: string) {
    this._panel = panel;
    this._update(context);

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
  }

  public static show(context: string) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    if (ContextPanel.currentPanel) {
      ContextPanel.currentPanel._panel.reveal(column);
      ContextPanel.currentPanel._update(context);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'contextPanel',
      'Context Output',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      }
    );

    ContextPanel.currentPanel = new ContextPanel(panel, context);
  }

  private _update(context: string) {
    this._panel.webview.html = this._getHtmlForWebview(context);
  }

  public dispose() {
    ContextPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }

  private _getHtmlForWebview(content: string) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: var(--vscode-font-family);
            color: var(--vscode-editor-foreground);
            background-color: var(--vscode-editor-background);
            padding: 20px;
            line-height: 1.6;
          }
          pre {
            background-color: var(--vscode-textPreformat-background);
            color: var(--vscode-textPreformat-foreground);
            padding: 15px;
            border-radius: 6px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
          }
          .toolbar {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            position: sticky;
            top: 0;
            background: var(--vscode-editor-background);
            padding: 10px 0;
            border-bottom: 1px solid var(--vscode-panel-border);
          }
          button {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 6px 12px;
            cursor: pointer;
            border-radius: 2px;
          }
          button:hover {
            background: var(--vscode-button-hoverBackground);
          }
        </style>
      </head>
      <body>
        <div class="toolbar">
          <button onclick="copyContent()">Copy All</button>
        </div>
        <pre id="content">${content}</pre>
        <script>
          const vscode = acquireVsCodeApi();
          function copyContent() {
            const text = document.getElementById('content').innerText;
            navigator.clipboard.writeText(text);
            // Optionally notify VS Code
          }
        </script>
      </body>
      </html>
    `;
  }
}
