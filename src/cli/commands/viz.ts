import { Command } from "commander";
import chalk from "chalk";
import * as fs from "fs/promises";
import path from "path";
import Database from "better-sqlite3";

// ─── Grouping heuristics ──────────────────────────────────────────────────────

interface GroupDef {
  label: string;
  color: string;
  bg: string;
  border: string;
}

function getGroup(filePath: string): GroupDef {
  const p = filePath.toLowerCase();

  if (p.includes("vscode") || p.includes("extension"))
    return { label: "VSCode Extension", color: "#1d4ed8", bg: "rgba(29,78,216,0.06)", border: "rgba(29,78,216,0.28)" };
  if (p.includes("scratch/") || p.includes("scripts/") || p.includes("/test") || p.includes("/eval"))
    return { label: "Scratch / Scripts", color: "#9a3412", bg: "rgba(154,52,18,0.06)", border: "rgba(154,52,18,0.25)" };
  if (p.includes("/cli/"))
    return { label: "CLI", color: "#7c3aed", bg: "rgba(124,58,237,0.06)", border: "rgba(124,58,237,0.28)" };
  if (p.includes("/parser/") || p.includes("/chunker") || p.includes("/languages/"))
    return { label: "Parser", color: "#0369a1", bg: "rgba(3,105,161,0.06)", border: "rgba(3,105,161,0.28)" };
  if (p.includes("/graph/"))
    return { label: "Graph", color: "#0f766e", bg: "rgba(15,118,110,0.06)", border: "rgba(15,118,110,0.28)" };
  if (p.includes("/retrieval/"))
    return { label: "Retrieval", color: "#b45309", bg: "rgba(180,83,9,0.06)", border: "rgba(180,83,9,0.28)" };
  if (p.includes("/embedding") || p.includes("/hnsw") || p.includes("gemini") || p.includes("openai"))
    return { label: "Embeddings", color: "#be185d", bg: "rgba(190,24,93,0.06)", border: "rgba(190,24,93,0.28)" };
  if (p.includes("/walker/") || p.includes("/detector"))
    return { label: "Walker", color: "#15803d", bg: "rgba(21,128,61,0.06)", border: "rgba(21,128,61,0.28)" };
  if (p.includes("component") || p.includes("/ui/") || p.includes("/views/"))
    return { label: "UI / Components", color: "#6d28d9", bg: "rgba(109,40,217,0.06)", border: "rgba(109,40,217,0.28)" };
  if (p.includes("/api/") || p.includes("/routes/") || p.includes("/handlers/"))
    return { label: "API / Routes", color: "#0891b2", bg: "rgba(8,145,178,0.06)", border: "rgba(8,145,178,0.28)" };
  if (p.includes("/db/") || p.includes("/store/") || p.includes("/repository"))
    return { label: "Data / Storage", color: "#065f46", bg: "rgba(6,95,70,0.06)", border: "rgba(6,95,70,0.28)" };

  return { label: "Utils / Shared", color: "#525252", bg: "rgba(82,82,82,0.06)", border: "rgba(82,82,82,0.22)" };
}

// ─── HTML template ────────────────────────────────────────────────────────────

function generateHtml(
  projectName: string,
  files: string[],
  edges: { from: string; to: string }[]
): string {
  const groupMap = new Map<string, { def: GroupDef; files: string[] }>();
  for (const f of files) {
    const def = getGroup(f);
    if (!groupMap.has(def.label)) groupMap.set(def.label, { def, files: [] });
    groupMap.get(def.label)!.files.push(f);
  }

  const adjMap: Record<string, string[]> = {};
  const radjMap: Record<string, string[]> = {};
  for (const f of files) { adjMap[f] = []; radjMap[f] = []; }
  for (const e of edges) {
    if (!adjMap[e.from]) adjMap[e.from] = [];
    if (!radjMap[e.to]) radjMap[e.to] = [];
    adjMap[e.from].push(e.to);
    radjMap[e.to].push(e.from);
  }

  const groupsJson = JSON.stringify(
    Array.from(groupMap.entries()).map(([label, { def, files }]) => ({
      label,
      ...def,
      files,
    }))
  );

  const adjJson = JSON.stringify(adjMap);
  const radjJson = JSON.stringify(radjMap);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${projectName} — Architecture</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      /* Dark mode — deep backgrounds, high-contrast text */
      --bg-primary: #0a0a0c;
      --bg-secondary: #111114;
      --bg-card: #16161a;
      --text-primary: #f0f0f3;
      --text-secondary: #b0b0bc;
      --text-muted: #72727e;
      --border-color: rgba(255,255,255,0.10);
      --border-light: rgba(255,255,255,0.12);
      --hover-bg: rgba(255,255,255,0.10);
      --chip-bg: rgba(255,255,255,0.07);
      --placeholder: #55555f;
      --empty-hint: #44444e;
    }

    body.light {
      --bg-primary: #e8e8ec;
      --bg-secondary: #f2f2f5;
      --bg-card: #fafafa;
      --text-primary: #111118;
      --text-secondary: #2a2a35;
      --text-muted: #555560;
      --border-color: rgba(0,0,0,0.16);
      --border-light: rgba(0,0,0,0.13);
      --hover-bg: rgba(0,0,0,0.08);
      --chip-bg: rgba(0,0,0,0.07);
      --placeholder: #8888a0;
      --empty-hint: #9999aa;
    }

    body {
      font-family: "SF Mono", "Fira Code", "Cascadia Code", ui-monospace, monospace;
      background: var(--bg-primary);
      color: var(--text-primary);
      min-height: 100vh;
      padding: 28px 24px 56px;
      transition: background-color 0.3s, color 0.3s;
    }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 16px;
    }
    .header-left { display: flex; align-items: baseline; gap: 10px; }
    .title {
      font-size: 15px;
      font-weight: 700;
      color: var(--text-primary);
      letter-spacing: -0.01em;
    }
    .subtitle {
      font-size: 11px;
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }
    .stats { font-size: 11px; color: var(--text-muted); }
    .stats span { color: var(--text-secondary); font-weight: 600; }

    /* ── Buttons ── */
    .reset-btn, .theme-toggle {
      font-family: inherit;
      font-size: 11px;
      background: var(--chip-bg);
      border: 1px solid var(--border-light);
      border-radius: 5px;
      padding: 5px 12px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;
      letter-spacing: 0.03em;
      font-weight: 600;
    }
    .reset-btn:hover, .theme-toggle:hover {
      background: var(--hover-bg);
      color: var(--text-primary);
    }

    /* ── Legend ── */
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 10px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      font-weight: 600;
    }
    .legend-dot {
      width: 8px; height: 8px;
      border-radius: 2px;
      border: 1px solid;
      flex-shrink: 0;
    }

    /* ── Canvas ── */
    .arch-canvas { position: relative; width: 100%; }

    /* ── Group cards ── */
    .group-card {
      position: absolute;
      border-radius: 8px;
      border: 1px solid;
      padding: 10px 11px 12px;
      transition: opacity 0.2s;
    }
    .group-card.all-dimmed { opacity: 0.10; }

    .group-title {
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.10em;
      text-transform: uppercase;
      margin-bottom: 8px;
      padding-bottom: 6px;
      border-bottom: 1px solid currentColor;
      opacity: 0.75;
    }

    /* ── File pills ──
       Key readability changes vs original:
       - font-size: 11px (was 10px)
       - font-weight: 700 (was 500)
       - opacity: 1 (was 0.75)
       - text-shadow for dark mode contrast
       - padding: 4px 8px (was 3px 7px)
    */
    .node-pill {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 3px;
      margin: 2px 2px;
      display: inline-block;
      cursor: pointer;
      transition: all 0.15s;
      border: 1px solid transparent;
      line-height: 1.45;
      white-space: nowrap;
      opacity: 1;
      letter-spacing: 0.015em;
      text-shadow: 0 1px 3px rgba(0,0,0,0.45);
    }

    /* No text shadow in light mode — looks dirty on light backgrounds */
    body.light .node-pill {
      text-shadow: none;
    }

    .node-pill:hover {
      opacity: 1;
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
    }

    .node-pill.selected {
      opacity: 1;
      border-color: #4f8ef7 !important;
      box-shadow: 0 0 0 2px rgba(79,142,247,0.28);
      background: rgba(79,142,247,0.12) !important;
    }

    .node-pill.dimmed {
      opacity: 0.12;
      pointer-events: none;
    }

    .node-pill.connected { opacity: 1; }

    /* ── SVG edges ── */
    svg.edge-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      overflow: visible;
    }

    /* ── Info panel ── */
    .info-panel {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: 8px;
      padding: 14px 16px;
      margin-top: 18px;
      font-size: 11px;
      min-height: 76px;
      transition: background-color 0.3s, border-color 0.3s;
    }
    .info-file {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 10px;
      word-break: break-all;
      letter-spacing: -0.01em;
    }
    .deps-row { display: flex; gap: 20px; flex-wrap: wrap; }
    .dep-col { flex: 1; min-width: 140px; }
    .dep-label {
      color: var(--text-secondary);
      font-size: 9px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 6px;
    }
    .dep-chip {
      background: var(--chip-bg);
      border: 1px solid var(--border-light);
      border-radius: 3px;
      padding: 3px 8px;
      font-size: 10px;
      font-weight: 600;
      display: inline-block;
      margin: 2px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;
    }
    .dep-chip:hover {
      color: #4f8ef7;
      border-color: rgba(79,142,247,0.45);
      background: rgba(79,142,247,0.08);
    }
    .empty-hint { color: var(--empty-hint); font-style: italic; font-size: 10px; }
    .placeholder { color: var(--placeholder); font-size: 11px; }

    /* ── Edge legend ── */
    .edge-legend {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-top: 12px;
    }
    .edge-legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 10px;
      color: var(--text-secondary);
      letter-spacing: 0.03em;
      font-weight: 600;
    }
    .edge-legend-line { width: 20px; height: 1.5px; border-radius: 1px; }
  </style>
</head>
<body>

<div class="header">
  <div class="header-left">
    <span class="title">${projectName}</span>
    <span class="subtitle">architecture</span>
  </div>
  <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
    <span class="stats"><span>${files.length}</span> files &nbsp;·&nbsp; <span>${edges.length}</span> edges</span>
    <button class="theme-toggle" id="themeToggle">🌙 dark</button>
    <button class="reset-btn" id="resetBtn">↺ reset</button>
  </div>
</div>

<div class="legend" id="legend"></div>

<div class="arch-canvas" id="canvas">
  <svg class="edge-layer" id="edgeSvg">
    <defs>
      <marker id="ah-import" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#4f8ef7" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="ah-usedby" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#34d399" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>
  </svg>
</div>

<div class="info-panel" id="infoPanel">
  <div class="placeholder">select a file to inspect its connections</div>
</div>

<div class="edge-legend">
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#4f8ef7"></div>imports (outgoing)
  </div>
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#34d399"></div>used by (incoming)
  </div>
</div>

<script>
const GROUPS = ${groupsJson};
const ADJ   = ${adjJson};
const RADJ  = ${radjJson};

function shortName(f) {
  return f.split('/').pop().replace(/\\.ts$/, '');
}

const canvas   = document.getElementById('canvas');
const edgeSvg  = document.getElementById('edgeSvg');
const infoPanel = document.getElementById('infoPanel');
const legendEl = document.getElementById('legend');

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

function setTheme(dark) {
  if (dark) {
    document.body.classList.remove('light');
    themeToggle.textContent = '🌙 dark';
  } else {
    document.body.classList.add('light');
    themeToggle.textContent = '☀️ light';
  }
  isDark = dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => setTheme(!isDark));

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') setTheme(false);
else if (savedTheme === 'dark') setTheme(true);

// Legend — render group color on the label text itself for clarity
GROUPS.forEach(g => {
  const item = document.createElement('div');
  item.className = 'legend-item';
  item.innerHTML = \`<div class="legend-dot" style="background:\${g.bg};border-color:\${g.border};"></div><span style="color:\${g.color}">\${g.label}</span>\`;
  legendEl.appendChild(item);
});

let selectedFile = null;
let edgeEls = [];

function layout() {
  const W = canvas.offsetWidth;
  const COL = W < 500 ? 1 : W < 800 ? 2 : 3;
  const GUTTER = 14;
  const colW = Math.floor((W - GUTTER * (COL + 1)) / COL);
  const colHeights = Array(COL).fill(GUTTER);

  canvas.querySelectorAll('.group-card').forEach(e => e.remove());

  GROUPS.forEach((g, gi) => {
    const col = gi % COL;
    const x = GUTTER + col * (colW + GUTTER);
    const y = colHeights[col];

    const card = document.createElement('div');
    card.className = 'group-card';
    card.dataset.gid = g.label;
    card.style.cssText = \`left:\${x}px;top:\${y}px;width:\${colW}px;background:\${g.bg};border-color:\${g.border};color:\${g.color};\`;

    const title = document.createElement('div');
    title.className = 'group-title';
    title.textContent = g.label;
    card.appendChild(title);

    const pillsDiv = document.createElement('div');
    (g.files || []).forEach(f => {
      const pill = document.createElement('span');
      pill.className = 'node-pill';
      pill.dataset.file = f;
      pill.textContent = shortName(f);
      pill.title = f;
      pill.style.cssText = \`background:\${g.bg};color:\${g.color};border-color:\${g.border};\`;
      pill.addEventListener('click', () => selectFile(f));
      pillsDiv.appendChild(pill);
    });
    card.appendChild(pillsDiv);
    canvas.appendChild(card);

    const pillsPerRow = Math.max(1, Math.floor(colW / 90));
    const rows = Math.ceil((g.files || []).length / pillsPerRow);
    colHeights[col] += 36 + rows * 30 + GUTTER;
  });

  const totalH = Math.max(...colHeights) + 24;
  canvas.style.height = totalH + 'px';
  edgeSvg.setAttribute('viewBox', \`0 0 \${W} \${totalH}\`);
}

function getCenter(el) {
  const r  = el.getBoundingClientRect();
  const cr = canvas.getBoundingClientRect();
  return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top + r.height / 2 };
}

function drawEdge(from, to, color, markerId) {
  const dx = to.x - from.x;
  const mx = from.x + dx * 0.5;
  const d = \`M\${from.x},\${from.y} C\${mx},\${from.y} \${mx},\${to.y} \${to.x},\${to.y}\`;
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '1.4');
  path.setAttribute('opacity', '0.75');
  path.setAttribute('marker-end', \`url(#\${markerId})\`);
  edgeSvg.appendChild(path);
  edgeEls.push(path);
}

function selectFile(f) {
  if (selectedFile === f) { resetAll(); return; }
  selectedFile = f;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];

  const imports = ADJ[f]  || [];
  const usedBy  = RADJ[f] || [];
  const connected = new Set([f, ...imports, ...usedBy]);

  canvas.querySelectorAll('.node-pill').forEach(p => {
    p.classList.remove('selected', 'dimmed', 'connected');
    const pf = p.dataset.file;
    if (pf === f)              p.classList.add('selected');
    else if (connected.has(pf)) p.classList.add('connected');
    else                        p.classList.add('dimmed');
  });

  canvas.querySelectorAll('.group-card').forEach(card => {
    const g = GROUPS.find(x => x.label === card.dataset.gid);
    const hasConn = g && (g.files || []).some(gf => connected.has(gf));
    card.classList.toggle('all-dimmed', !hasConn);
  });

  requestAnimationFrame(() => {
    const srcEl = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(f)}"]\`);
    if (!srcEl) return;
    const srcC = getCenter(srcEl);
    imports.forEach(target => {
      const tEl = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(target)}"]\`);
      if (tEl) drawEdge(srcC, getCenter(tEl), '#4f8ef7', 'ah-import');
    });
    usedBy.forEach(src => {
      const sEl = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(src)}"]\`);
      if (sEl) drawEdge(getCenter(sEl), srcC, '#34d399', 'ah-usedby');
    });
  });

  infoPanel.innerHTML = \`
    <div class="info-file">\${f}</div>
    <div class="deps-row">
      <div class="dep-col">
        <div class="dep-label">imports (\${imports.length})</div>
        \${imports.length
          ? imports.map(t => \`<span class="dep-chip" title="\${t}" onclick="selectFile('\${t.replace(/'/g, "\\\\'")}')">→ \${shortName(t)}</span>\`).join('')
          : '<span class="empty-hint">no outgoing imports</span>'}
      </div>
      <div class="dep-col">
        <div class="dep-label">used by (\${usedBy.length})</div>
        \${usedBy.length
          ? usedBy.map(t => \`<span class="dep-chip" title="\${t}" onclick="selectFile('\${t.replace(/'/g, "\\\\'")}')">← \${shortName(t)}</span>\`).join('')
          : '<span class="empty-hint">not imported anywhere</span>'}
      </div>
    </div>\`;
}

function resetAll() {
  selectedFile = null;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];
  canvas.querySelectorAll('.node-pill').forEach(p => p.classList.remove('selected', 'dimmed', 'connected'));
  canvas.querySelectorAll('.group-card').forEach(c => c.classList.remove('all-dimmed'));
  infoPanel.innerHTML = '<div class="placeholder">select a file to inspect its connections</div>';
}

window.selectFile = selectFile;
document.getElementById('resetBtn').addEventListener('click', resetAll);

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { resetAll(); layout(); }, 150);
});

layout();
</script>
</body>
</html>`;
}

// ─── Command registration ─────────────────────────────────────────────────────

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

      const fileRows = db
        .prepare("SELECT DISTINCT file_path FROM chunks ORDER BY file_path")
        .all() as { file_path: string }[];

      const edgeRows = db
        .prepare(`
          SELECT DISTINCT
            c1.file_path AS from_file,
            c2.file_path AS to_file
          FROM edges e
          JOIN chunks c1 ON e.from_chunk_id = c1.id
          JOIN chunks c2 ON e.to_chunk_id   = c2.id
          WHERE c1.file_path != c2.file_path
        `)
        .all() as { from_file: string; to_file: string }[];

      const files = fileRows.map((r) => r.file_path);
      const edges = edgeRows.map((r) => ({ from: r.from_file, to: r.to_file }));

      let finalOutput: string;

      if (isHtml) {
        const projectName = path.basename(rootDir);
        finalOutput = generateHtml(projectName, files, edges);
      } else {
        let mermaidText = "graph LR\n";
        mermaidText += '    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px,color:#333,font-size:12px;\n';
        mermaidText += '    classDef source fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#01579b,font-weight:bold;\n\n';

        const fileIdMap = new Map<string, string>();
        files.forEach((f, i) => {
          const id = `file_${i}`;
          fileIdMap.set(f, id);
          mermaidText += `    ${id}["${f}"]:::source\n`;
        });
        edges.forEach((e) => {
          const fromId = fileIdMap.get(e.from);
          const toId   = fileIdMap.get(e.to);
          if (fromId && toId) mermaidText += `    ${fromId} --> ${toId}\n`;
        });

        finalOutput = `# Project Architecture\n\n\`\`\`mermaid\n${mermaidText}\n\`\`\``;
      }

      await fs.writeFile(outputPath, finalOutput, "utf-8");
      console.error(chalk.green(`✓ Visualization written to ${outputPath}`));
    });
}

export { registerVizCommand };