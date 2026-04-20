import * as vscode from 'vscode';
import { runEngine } from './runner.js';

/**
 * Checks if the context-engine CLI is installed and accessible.
 * Prompts the user to install or configure if it's missing.
 */
export async function checkCliInstallation(): Promise<boolean> {
    try {
        // Run help to check if binary is accessible
        await runEngine(['--help'], process.cwd());
        return true;
    } catch (error) {
        const installAction = 'Install Now';
        const setPathAction = 'Set Path';
        
        const result = await vscode.window.showErrorMessage(
            'Context Engine CLI not found. Please install it globally or set the executable path in settings.',
            installAction,
            setPathAction
        );

        if (result === installAction) {
            const terminal = vscode.window.createTerminal('Install Context Engine');
            terminal.show();
            terminal.sendText('npm install -g context-engine');
        } else if (result === setPathAction) {
            vscode.commands.executeCommand('workbench.action.openSettings', 'context-engine.cliPath');
        }
        
        return false;
    }
}
