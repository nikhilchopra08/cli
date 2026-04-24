import { Command } from "commander";
import chalk from "chalk";
import * as fs from "fs/promises";
import path from "path";
import Database from "better-sqlite3";

function registerVizCommand(program: Command) {
  program
    .command("viz [rootDir]")
    .description("Generate a high-level architectural diagram")
    .option("--output <path>", "Output file path (default: ARCHITECTURE.md or .html)")
    .option("--html", "Generate a standalone HTML visualization")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const isHtml = options.html;
      const defaultExt = isHtml ? "html" : "md";
      const outputPath = path.join(rootDir, options.output || `ARCHITECTURE.${defaultExt}`);

      if (!(await fs.access(dbPath).then(() => true).catch(() => false))) {
        console.error(chalk.red("Error: Graph database not found. Run 'index' first."));
        process.exit(1);
      }

      const db = new Database(dbPath);
      console.error(chalk.cyan("Generating architectural visualization..."));

      const files = db.prepare("SELECT DISTINCT file_path FROM chunks").all() as { file_path: string }[];
      
      const fileEdges = db.prepare(`
        SELECT DISTINCT 
          c1.file_path as from_file, 
          c2.file_path as to_file
        FROM edges e
        JOIN chunks c1 ON e.from_chunk_id = c1.id
        JOIN chunks c2 ON e.to_chunk_id = c2.id
        WHERE c1.file_path != c2.file_path
      `).all() as { from_file: string; to_file: string }[];

      let mermaidText = "graph LR\n";
      mermaidText += "    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px,color:#333,font-size:12px;\n";
      mermaidText += "    classDef source fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#01579b,font-weight:bold;\n";
      mermaidText += "    classDef component fill:#fff3e0,stroke:#e65100,stroke-width:2px,color:#e65100;\n\n";

      const fileIdMap = new Map<string, string>();
      const fileStyleMap = new Map<string, string>();
      
      files.forEach((f, i) => {
        const id = `file_${i}`;
        fileIdMap.set(f.file_path, id);
        let style = ":::source";
        if (f.file_path.includes("component") || f.file_path.includes("ui")) style = ":::component";
        fileStyleMap.set(f.file_path, style);
        mermaidText += `    ${id}["${f.file_path}"]${style}\n`;
      });

      // Build adjacency map for quick lookup
      const adjacencyMap = new Map<string, Set<string>>();
      fileEdges.forEach(edge => {
        if (!adjacencyMap.has(edge.from_file)) {
          adjacencyMap.set(edge.from_file, new Set());
        }
        if (!adjacencyMap.has(edge.to_file)) {
          adjacencyMap.set(edge.to_file, new Set());
        }
        adjacencyMap.get(edge.from_file)!.add(edge.to_file);
        adjacencyMap.get(edge.to_file)!.add(edge.from_file);
      });

      fileEdges.forEach(edge => {
        const fromId = fileIdMap.get(edge.from_file);
        const toId = fileIdMap.get(edge.to_file);
        if (fromId && toId) {
          mermaidText += `    ${fromId} --> ${toId}\n`;
        }
      });

      let finalOutput = "";
      if (isHtml) {
        finalOutput = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Codebase Architecture - ${path.basename(rootDir)}</title>
    <style>
        body { 
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
            background-color: #f8f9fa; 
            margin: 0; 
            padding: 20px; 
        }
        .container { 
            max-width: 1200px; 
            margin: 0 auto; 
            background: white; 
            padding: 40px; 
            border-radius: 12px; 
            box-shadow: 0 4px 20px rgba(0,0,0,0.08); 
        }
        h1 { 
            color: #2d3436; 
            text-align: center; 
            margin-bottom: 40px; 
        }
        .mermaid { 
            display: flex; 
            justify-content: center; 
        }
        
        /* Interactive styles */
        .mermaid svg .node rect,
        .mermaid svg .node circle,
        .mermaid svg .node ellipse,
        .mermaid svg .node polygon {
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .mermaid svg .node text,
        .mermaid svg .node span {
            transition: all 0.3s ease;
        }
        
        .mermaid svg .edgePath path {
            transition: all 0.3s ease;
        }
        
        .mermaid svg .marker {
            transition: all 0.3s ease;
        }
        
        /* Dimmed nodes */
        .mermaid svg .node.dimmed rect,
        .mermaid svg .node.dimmed circle,
        .mermaid svg .node.dimmed ellipse,
        .mermaid svg .node.dimmed polygon {
            opacity: 0.15;
            filter: grayscale(80%);
        }
        
        .mermaid svg .node.dimmed text,
        .mermaid svg .node.dimmed span {
            opacity: 0.2;
        }
        
        /* Dimmed edges */
        .mermaid svg .edgePath.dimmed path {
            opacity: 0.08;
            stroke-width: 1px;
        }
        
        .mermaid svg .edgePath.dimmed marker path {
            opacity: 0.08;
        }
        
        /* Highlighted nodes (selected + connected) */
        .mermaid svg .node.highlighted rect,
        .mermaid svg .node.highlighted circle,
        .mermaid svg .node.highlighted ellipse,
        .mermaid svg .node.highlighted polygon {
            stroke: #0d47a1;
            stroke-width: 3px;
            fill: #1565c0;
            opacity: 1;
            filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
        }
        
        .mermaid svg .node.highlighted text,
        .mermaid svg .node.highlighted span {
            fill: #ffffff;
            font-weight: bold;
            opacity: 1;
        }
        
        /* Highlighted edges */
        .mermaid svg .edgePath.highlighted path {
            stroke: #1565c0;
            stroke-width: 3px;
            opacity: 1;
        }
        
        .mermaid svg .edgePath.highlighted marker path {
            fill: #1565c0;
            opacity: 1;
        }
        
        .toolbar {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 10px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            z-index: 1000;
        }

        .toolbar button {
            background: #1565c0;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            transition: background 0.2s;
        }

        .toolbar button:hover {
            background: #0d47a1;
        }

        .legend {
            position: fixed;
            top: 20px;
            left: 20px;
            background: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            font-size: 13px;
            color: #555;
            z-index: 1000;
        }
    </style>
</head>
<body>
    <div class="legend">💡 Click any node to focus on its connections</div>
    <div class="toolbar">
        <button id="resetBtn">Reset Focus</button>
    </div>
    <div class="container">
        <h1>Project Architecture</h1>
        <pre class="mermaid">
${mermaidText}
        </pre>
    </div>
    <script type="module">
        import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
        mermaid.initialize({ 
            startOnLoad: true, 
            theme: 'neutral',
            securityLevel: 'loose'
        });
        
        // Store adjacency data for the interactive layer
        const adjacencyMap = ${JSON.stringify(Object.fromEntries(
          Array.from(adjacencyMap.entries()).map(([key, value]) => [key, Array.from(value)])
        ))};
        
        const fileIdMap = ${JSON.stringify(Object.fromEntries(fileIdMap))};
        
        // Interactive functionality
        window.addEventListener('load', () => {
            setTimeout(() => {
                setupInteractivity();
            }, 1000);
        });

        function setupInteractivity() {
            const svg = document.querySelector('.mermaid svg');
            if (!svg) return;

            const nodes = svg.querySelectorAll('.node');
            const edges = svg.querySelectorAll('.edgePath');
            const resetBtn = document.getElementById('resetBtn');

            let focusedFilePath = null;

            // Build mapping from mermaid node ID to file path
            const nodeIdToFilePath = new Map();
            const filePathToNodeId = new Map();
            
            Object.entries(fileIdMap).forEach(([filePath, mermaidId]) => {
                // Mermaid generates IDs like "flowchart-file_0-123"
                nodes.forEach(node => {
                    if (node.id && node.id.includes(mermaidId)) {
                        nodeIdToFilePath.set(node.id, filePath);
                        filePathToNodeId.set(filePath, node.id);
                    }
                });
            });

            nodes.forEach(node => {
                node.style.cursor = 'pointer';
                node.addEventListener('click', (e) => {
                    e.stopPropagation();
                    
                    const clickedFilePath = nodeIdToFilePath.get(node.id);
                    if (!clickedFilePath) return;

                    // Reset previous focus
                    resetFocus();

                    focusedFilePath = clickedFilePath;
                    
                    // Get connected files
                    const connectedFiles = new Set(adjacencyMap[clickedFilePath] || []);
                    connectedFiles.add(clickedFilePath); // Include the selected node
                    
                    // Dim everything first
                    nodes.forEach(n => n.classList.add('dimmed'));
                    edges.forEach(edge => edge.classList.add('dimmed'));
                    
                    // Highlight connected nodes (including selected)
                    nodes.forEach(n => {
                        const fp = nodeIdToFilePath.get(n.id);
                        if (fp && connectedFiles.has(fp)) {
                            n.classList.remove('dimmed');
                            n.classList.add('highlighted');
                        }
                    });
                    
                    // Highlight connected edges
                    edges.forEach(edge => {
                        // Find which nodes this edge connects
                        const fromNode = findEdgeEndpoint(edge, 'from');
                        const toNode = findEdgeEndpoint(edge, 'to');
                        
                        const fromFP = fromNode ? nodeIdToFilePath.get(fromNode.id) : null;
                        const toFP = toNode ? nodeIdToFilePath.get(toNode.id) : null;
                        
                        if (fromFP && toFP && connectedFiles.has(fromFP) && connectedFiles.has(toFP)) {
                            edge.classList.remove('dimmed');
                            edge.classList.add('highlighted');
                        }
                    });
                });
            });

            // Reset on click outside
            svg.addEventListener('click', (e) => {
                if (e.target === svg) {
                    resetFocus();
                }
            });

            resetBtn.addEventListener('click', resetFocus);

            function resetFocus() {
                focusedFilePath = null;
                nodes.forEach(n => {
                    n.classList.remove('dimmed', 'highlighted');
                });
                edges.forEach(edge => {
                    edge.classList.remove('dimmed', 'highlighted');
                });
            }

            function findEdgeEndpoint(edge, direction) {
                // Try to figure out which nodes this edge connects
                const edgeId = edge.id || '';
                const edgeLabel = edge.querySelector('.edgeLabel text')?.textContent || '';
                
                // Parse edge ID to find connected mermaid node IDs
                // Mermaid edge IDs often contain the node IDs
                let targetMermaidId = null;
                
                nodes.forEach(node => {
                    const nodeId = node.id;
                    if (nodeId && edgeId && edgeId.includes(nodeId.replace('flowchart-', '').split('-')[0])) {
                        if (direction === 'from' && edgeId.indexOf(nodeId) < edgeId.lastIndexOf(nodeId)) {
                            targetMermaidId = nodeId;
                        } else if (direction === 'to') {
                            targetMermaidId = nodeId;
                        }
                    }
                });
                
                // Fallback: try to find nodes by position
                if (!targetMermaidId) {
                    const edgePath = edge.querySelector('path');
                    if (edgePath) {
                        const d = edgePath.getAttribute('d') || '';
                        // Parse the path to get start/end points
                        const points = d.match(/[\d.]+/g);
                        if (points && points.length >= 4) {
                            const x1 = parseFloat(points[0]);
                            const y1 = parseFloat(points[1]);
                            const x2 = parseFloat(points[points.length - 2]);
                            const y2 = parseFloat(points[points.length - 1]);
                            
                            const targetX = direction === 'from' ? x1 : x2;
                            const targetY = direction === 'from' ? y1 : y2;
                            
                            // Find closest node to this endpoint
                            let minDist = Infinity;
                            nodes.forEach(node => {
                                const rect = node.getBoundingClientRect();
                                const svgRect = svg.getBoundingClientRect();
                                const cx = rect.left + rect.width / 2 - svgRect.left;
                                const cy = rect.top + rect.height / 2 - svgRect.top;
                                const dist = Math.hypot(cx - targetX, cy - targetY);
                                if (dist < minDist && dist < 100) {
                                    minDist = dist;
                                    targetMermaidId = node.id;
                                }
                            });
                        }
                    }
                }
                
                return targetMermaidId ? document.getElementById(targetMermaidId) : null;
            }
        }
    </script>
</body>
</html>`;
      } else {
        finalOutput = `# Project Architecture\n\n\`\`\`mermaid\n${mermaidText}\`\`\``;
      }

      await fs.writeFile(outputPath, finalOutput, "utf-8");
      console.error(chalk.green(`✓ Visualization generated to ${outputPath}`));
    });
}

export { registerVizCommand };