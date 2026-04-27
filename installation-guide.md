# Installation and Setup Guide

To run the **Context Engine** project on any computer, follow these steps. This project is a Node.js-based CLI tool with native dependencies, so you'll need a standard development environment.

## 1. Prerequisites
Ensure you have the following installed:
*   **Node.js**: Version 18 or higher (Recommended: v20+).
*   **Package Manager**: `npm`, `yarn`, or `bun`.
*   **Build Tools** (Required for native dependencies like `tree-sitter` and `hnswlib`):
    *   **macOS**: `xcode-select --install`
    *   **Windows**: `npm install --global windows-build-tools` or install Visual Studio with "Desktop development with C++".
    *   **Linux**: `sudo apt install build-essential python3`

## 2. Setup and Installation
1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd cli
    ```
2.  **Install dependencies**:
    Using `npm`:
    ```bash
    npm install
    ```
    *Note: The project also supports `bun` (`bun install`) as mentioned in the README.*
3.  **Configure Environment Variables (Optional)**:
    Previously, a Google Gemini API key was required. The project now uses **local embeddings** by default. If you still wish to use Gemini for other LLM-related tasks, create a `.env` file:
    ```bash
    GEMINI_API_KEY=your_api_key_here
    ```

## 3. Building the Project
The project is written in TypeScript and must be compiled to JavaScript before running the production build:
```bash
npm run build
```
This generates the output in the `dist/` directory.

## 4. Running the CLI
You can run the project in two ways:

### A. Development Mode (Directly from TS)
Use `tsx` to run the source files without a manual build step:
```bash
npm run dev -- index  # To index a project
```

### B. Production Mode (Compiled JS)
Run the compiled entry point:
```bash
node dist/cli/index.js index
```

### C. Global Installation (Recommended)
Link the package to your system to use the `context-engine` command anywhere:
```bash
npm link
# Now you can run:
context-engine index
```

## 5. Common Commands
Once installed, you can use the following core commands:
*   `context-engine index`: Analyzes the current directory and builds a semantic graph.
*   `context-engine query "How is auth handled?"`: Ask questions about your codebase.
*   `context-engine generate`: Creates a comprehensive `CODEBASE.md` file.
*   `context-engine watch`: Monitors file changes and updates the index in real-time.
*   `context-engine viz`: Opens a visual representation of your codebase architecture.

---

## VS Code Extension
If you want to use the VS Code extension included in the repo (`context-engine-vscode/`):
1.  Open the `context-engine-vscode` folder in VS Code.
2.  Press `F5` to launch a new VS Code window with the extension loaded.
3.  Ensure the CLI is installed globally (`npm link`) for the extension to work.
