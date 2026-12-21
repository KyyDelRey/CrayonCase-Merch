import { spawn, type ChildProcess } from "node:child_process";
import * as path from "node:path";

// ANSI Escape Codes
const ESC = "\x1b";
const RESET = `${ESC}[0m`;
const BOLD = `${ESC}[1m`;
const CLEAR_SCREEN = `${ESC}[2J${ESC}[H`;
const ALT_BUFFER_ON = `${ESC}[?1049h`;
const ALT_BUFFER_OFF = `${ESC}[?1049l`;
const CURSOR_HIDE = `${ESC}[?25l`;
const CURSOR_SHOW = `${ESC}[?25h`;

// Crayon Case Neo-Brutalist Truecolor Palette (matches frontend/assets/css/main.css)
const CC_BLUE = `${ESC}[38;2;108;156;230m`; // #6C9CE6 Periwinkle Blue
const CC_BLUE_BG = `${ESC}[48;2;108;156;230m`;
const CC_YELLOW = `${ESC}[38;2;253;224;71m`; // #FDE047 Pastel Yellow
const CC_YELLOW_BG = `${ESC}[48;2;253;224;71m`;
const CC_SKY = `${ESC}[38;2;125;211;252m`; // #7DD3FC Sky Cyan
const CC_MINT = `${ESC}[38;2;134;239;172m`; // #86EFAC Mint Green
const CC_ROSE = `${ESC}[38;2;253;164;175m`; // #FDA4AF Rose Pink
const CC_ROSE_BG = `${ESC}[48;2;253;164;175m`;
const CC_INK = `${ESC}[38;2;15;23;42m`; // #0F172A Deep Ink
const CC_CREAM = `${ESC}[38;2;246;244;236m`; // #F6F4EC Warm Canvas
const CC_MUTED = `${ESC}[38;2;148;163;184m`; // #94A3B8 Slate Muted

type ServiceId = "backend" | "frontend";
type ServiceStatus = "STOPPED" | "STARTING" | "RUNNING" | "OFFLINE" | "CRASHED";

interface Service {
  id: ServiceId;
  name: string;
  shortName: string;
  dir: string;
  cmd: string;
  healthUrl: string;
  accent: string;
  accentBg: string;
  port: number;
  status: ServiceStatus;
  hasStartedOnce: boolean;
  process: ChildProcess | null;
  logs: string[];
  scrollOffset: number;
  autoScroll: boolean;
  restarts: number;
}

const rootDir = process.cwd();
const isWindows = process.platform === "win32";
const startedAt = Date.now();

const services: Record<ServiceId, Service> = {
  backend: {
    id: "backend",
    name: "GO GIN API + AIR",
    shortName: "API",
    dir: path.join(rootDir, "backend"),
    cmd: "air",
    healthUrl: "http://localhost:8080/",
    accent: CC_SKY,
    accentBg: `${ESC}[48;2;125;211;252m`,
    port: 8080,
    status: "STARTING",
    hasStartedOnce: false,
    process: null,
    logs: [],
    scrollOffset: 0,
    autoScroll: true,
    restarts: 0,
  },
  frontend: {
    id: "frontend",
    name: "NUXT 3 + BUN",
    shortName: "WEB",
    dir: path.join(rootDir, "frontend"),
    cmd: "bun run dev",
    healthUrl: "http://localhost:3000/",
    accent: CC_BLUE,
    accentBg: CC_BLUE_BG,
    port: 3000,
    status: "STARTING",
    hasStartedOnce: false,
    process: null,
    logs: [],
    scrollOffset: 0,
    autoScroll: true,
    restarts: 0,
  },
};

let activePane: ServiceId = "backend";
let viewMode: "split-h" | "split-v" | "full" = "split-h";
let showHelp = false;
let isExiting = false;
let renderScheduled = false;
let healthTimer: ReturnType<typeof setInterval> | null = null;
let clockTimer: ReturnType<typeof setInterval> | null = null;

function stripAnsi(str: string): string {
  return str.replace(/\x1b\[[0-9;?]*[a-zA-Z]/g, "").replace(/\r/g, "");
}

function formatUptime(): string {
  const totalSec = Math.floor((Date.now() - startedAt) / 1000);
  const hh = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const ss = String(totalSec % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function timestamp(): string {
  const now = new Date();
  return [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

function truncateString(str: string, maxLen: number): string {
  if (maxLen <= 0) return "";
  const visible = stripAnsi(str);
  if (visible.length <= maxLen) return str;

  const limit = maxLen > 3 ? maxLen - 1 : maxLen;
  let count = 0;
  let res = "";
  let inEscape = false;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "\x1b") inEscape = true;

    if (inEscape) {
      res += ch;
      if (/[a-zA-Z]/.test(ch)) inEscape = false;
    } else {
      if (count >= limit) break;
      res += ch;
      count++;
    }
  }
  return maxLen > 3 ? `${res}${RESET}${CC_MUTED}…${RESET}` : `${res}${RESET}`;
}

function addLog(serviceId: ServiceId, text: string) {
  const svc = services[serviceId];
  const rawLines = text.split("\n");
  for (const rawLine of rawLines) {
    if (rawLine === "" && rawLines.length === 1) continue;
    svc.logs.push(rawLine.replace(/\r/g, ""));
    if (svc.logs.length > 2000) svc.logs.shift();
  }
  if (svc.autoScroll) svc.scrollOffset = 0;
  scheduleRender();
}

function scheduleRender() {
  if (renderScheduled || isExiting) return;
  renderScheduled = true;
  setImmediate(() => {
    renderScheduled = false;
    renderScreen();
  });
}

function killProcessTree(proc: ChildProcess | null) {
  if (!proc || proc.killed || !proc.pid) return;
  try {
    if (isWindows) {
      spawn("taskkill", ["/pid", String(proc.pid), "/T", "/F"], {
        stdio: "ignore",
      });
    } else {
      proc.kill("SIGTERM");
    }
  } catch {
    // ignore cleanup failures
  }
}

function startService(serviceId: ServiceId, isRestart = false) {
  const svc = services[serviceId];
  if (svc.process) {
    killProcessTree(svc.process);
    svc.process = null;
  }

  if (isRestart) svc.restarts += 1;
  svc.status = "STARTING";
  svc.hasStartedOnce = false;

  addLog(
    serviceId,
    `${CC_MUTED}${timestamp()}${RESET} ${svc.accent}${BOLD}[CRAYON CASE]${RESET} ${isRestart ? "Restarting" : "Starting"} ${svc.name} on :${svc.port}...`,
  );

  const proc = spawn(svc.cmd, {
    cwd: svc.dir,
    shell: true,
    env: {
      ...process.env,
      FORCE_COLOR: "1",
      COLORTERM: "truecolor",
      PORT: String(svc.port),
    },
  });

  svc.process = proc;

  proc.stdout?.on("data", (data) => addLog(serviceId, data.toString()));
  proc.stderr?.on("data", (data) => addLog(serviceId, data.toString()));

  proc.on("close", (code) => {
    if (isExiting || svc.process !== proc) return;
    svc.status = code === 0 ? "STOPPED" : "CRASHED";
    addLog(
      serviceId,
      `${CC_MUTED}${timestamp()}${RESET} ${CC_ROSE}${BOLD}[EXIT]${RESET} ${svc.name} exited with code ${code ?? "null"}`,
    );
    scheduleRender();
  });

  proc.on("error", (err) => {
    if (isExiting || svc.process !== proc) return;
    svc.status = "CRASHED";
    addLog(
      serviceId,
      `${CC_MUTED}${timestamp()}${RESET} ${CC_ROSE}${BOLD}[ERROR]${RESET} Failed to run ${svc.name}: ${err.message}`,
    );
    scheduleRender();
  });
}

async function checkServiceHealth(svc: Service) {
  if (!svc.process || svc.status === "CRASHED" || svc.status === "STOPPED") return;
  try {
    const res = await fetch(svc.healthUrl, {
      signal: AbortSignal.timeout(900),
    });
    if (res.status < 500) {
      svc.status = "RUNNING";
      svc.hasStartedOnce = true;
    }
  } catch {
    if (svc.hasStartedOnce && svc.status === "RUNNING") {
      svc.status = "OFFLINE";
    }
  }
}

async function checkHealth() {
  if (isExiting) return;
  await Promise.all([
    checkServiceHealth(services.backend),
    checkServiceHealth(services.frontend),
  ]);
  scheduleRender();
}

function openBrowser(url: string) {
  try {
    if (isWindows) {
      spawn("cmd", ["/c", "start", "", url], { stdio: "ignore", detached: true });
    } else if (process.platform === "darwin") {
      spawn("open", [url], { stdio: "ignore", detached: true });
    } else {
      spawn("xdg-open", [url], { stdio: "ignore", detached: true });
    }
    addLog("frontend", `${CC_MUTED}${timestamp()}${RESET} ${CC_MINT}[OPEN]${RESET} Opened ${url} in browser`);
  } catch {
    addLog("frontend", `${CC_MUTED}${timestamp()}${RESET} ${CC_ROSE}[OPEN]${RESET} Could not open ${url}`);
  }
}

function cleanupAndExit() {
  if (isExiting) return;
  isExiting = true;

  if (healthTimer) clearInterval(healthTimer);
  if (clockTimer) clearInterval(clockTimer);

  killProcessTree(services.backend.process);
  killProcessTree(services.frontend.process);

  process.stdout.write(CURSOR_SHOW + ALT_BUFFER_OFF + RESET);
  console.log(
    `\n${CC_BLUE_BG}${CC_INK}${BOLD} CRAYON CASE ${RESET} Dev TUI closed cleanly. See you at the next drop!\n`,
  );
  process.exit(0);
}

function renderStatusDot(status: ServiceStatus): string {
  switch (status) {
    case "RUNNING":
      return `${CC_MINT}● ONLINE${RESET}`;
    case "STARTING":
      return `${CC_YELLOW}◐ STARTING${RESET}`;
    case "OFFLINE":
      return `${CC_ROSE}○ OFFLINE${RESET}`;
    case "CRASHED":
      return `${CC_ROSE}✖ CRASHED${RESET}`;
    default:
      return `${CC_MUTED}■ STOPPED${RESET}`;
  }
}

function renderScreen() {
  if (isExiting) return;

  const cols = process.stdout.columns || 120;
  const rows = process.stdout.rows || 30;
  const isHorizontalSplit =
    viewMode === "split-h" || (viewMode !== "full" && cols >= 110);

  let buf = `${ESC}[H`;

  // 1. Neo-Brutalist Header Bar
  const brandBadge = `${CC_BLUE_BG}${CC_INK}${BOLD} CRAYON CASE // DEV TUI ${RESET}`;
  const apiPill = `${CC_SKY}${BOLD}API${RESET} ${renderStatusDot(services.backend.status)} ${CC_MUTED}:8080${RESET}`;
  const webPill = `${CC_BLUE}${BOLD}WEB${RESET} ${renderStatusDot(services.frontend.status)} ${CC_MUTED}:3000${RESET}`;
  const headerLeft = `${brandBadge}  ${apiPill}  ${CC_MUTED}│${RESET}  ${webPill}`;
  const headerRight = `${CC_YELLOW}${BOLD}${formatUptime()}${RESET}  ${CC_MUTED}[?] Help · [o] Open${RESET}`;

  const leftLen = stripAnsi(headerLeft).length;
  const rightLen = stripAnsi(headerRight).length;
  const padLen = Math.max(1, cols - leftLen - rightLen);

  buf += `${ESC}[2K${truncateString(`${headerLeft}${" ".repeat(padLen)}${headerRight}`, cols)}\n`;

  // 2. Main Pane Area
  const bodyRows = Math.max(4, rows - 2);

  if (showHelp) {
    buf += renderHelpOverlay(cols, bodyRows);
  } else if (viewMode === "full") {
    buf += renderBox(services[activePane], cols, bodyRows, true);
  } else if (isHorizontalSplit) {
    const leftWidth = Math.floor((cols - 1) / 2);
    const rightWidth = cols - leftWidth - 1;

    const leftLines = getBoxLines(
      services.backend,
      leftWidth,
      bodyRows,
      activePane === "backend",
    );
    const rightLines = getBoxLines(
      services.frontend,
      rightWidth,
      bodyRows,
      activePane === "frontend",
    );

    for (let r = 0; r < bodyRows; r++) {
      buf += `${leftLines[r] || " ".repeat(leftWidth)} ${rightLines[r] || " ".repeat(rightWidth)}\n`;
    }
  } else {
    const topHeight = Math.floor(bodyRows / 2);
    const bottomHeight = bodyRows - topHeight;
    buf += renderBox(services.backend, cols, topHeight, activePane === "backend");
    buf += renderBox(services.frontend, cols, bottomHeight, activePane === "frontend");
  }

  // 3. Footer Hotkey Bar
  const activeSvc = services[activePane];
  const scrollBadge = activeSvc.autoScroll
    ? `${CC_MINT}${BOLD}AUTO${RESET}`
    : `${CC_YELLOW}${BOLD}-${activeSvc.scrollOffset}L${RESET}`;

  const focusBadge = `${activeSvc.accentBg}${CC_INK}${BOLD} ${activeSvc.shortName} ${RESET}`;
  const hotkeys =
    `[Tab/1/2] Pane  [↑/↓/j/k] Scroll  [c] Clear  [r/R] Restart  [v] ${viewMode}  [o] Browser  [q] Quit`;
  const footerLine = `${focusBadge} ${scrollBadge}  ${CC_MUTED}${hotkeys}${RESET}`;

  buf += `${ESC}[2K${truncateString(footerLine, cols)}`;

  process.stdout.write(buf);
}

function getBoxLines(
  svc: Service,
  width: number,
  height: number,
  isFocused: boolean,
): string[] {
  const lines: string[] = [];

  // Double border for active pane (Neo-Brutalist emphasis), single border for inactive
  const tl = isFocused ? "╔" : "┌";
  const tr = isFocused ? "╗" : "┐";
  const bl = isFocused ? "╚" : "└";
  const br = isFocused ? "╝" : "┘";
  const h = isFocused ? "═" : "─";
  const v = isFocused ? "║" : "│";

  const borderCol = isFocused ? `${svc.accent}${BOLD}` : CC_MUTED;
  const activeTag = isFocused
    ? ` ${CC_YELLOW_BG}${CC_INK}${BOLD} ACTIVE ${RESET}`
    : "";
  const restartTag = svc.restarts > 0 ? ` ${CC_MUTED}↻${svc.restarts}${RESET}` : "";
  const titleStr = ` ${isFocused ? `${CC_CREAM}${BOLD}` : CC_MUTED}${svc.name}${RESET} ${CC_MUTED}http://localhost:${svc.port}${RESET} ${renderStatusDot(svc.status)}${restartTag}${activeTag} `;

  const titleLen = stripAnsi(titleStr).length;
  const fillLen = Math.max(0, width - titleLen - 3);
  lines.push(
    truncateString(
      `${borderCol}${tl}${h}${RESET}${titleStr}${borderCol}${h.repeat(fillLen)}${tr}${RESET}`,
      width,
    ),
  );

  const innerHeight = Math.max(1, height - 2);
  const innerWidth = Math.max(1, width - 4);
  const totalLogs = svc.logs.length;

  const startIndex = svc.autoScroll
    ? Math.max(0, totalLogs - innerHeight)
    : Math.max(0, totalLogs - innerHeight - svc.scrollOffset);

  const visibleLogs = svc.logs.slice(startIndex, startIndex + innerHeight);

  for (let i = 0; i < innerHeight; i++) {
    const safeLine = truncateString(visibleLogs[i] || "", innerWidth);
    const pad = " ".repeat(Math.max(0, innerWidth - stripAnsi(safeLine).length));
    lines.push(`${borderCol}${v}${RESET} ${safeLine}${pad} ${borderCol}${v}${RESET}`);
  }

  const lineCountLabel = ` ${totalLogs} lines `;
  const botFill = Math.max(0, width - lineCountLabel.length - 3);
  lines.push(
    truncateString(
      `${borderCol}${bl}${h.repeat(botFill)}${RESET}${CC_MUTED}${lineCountLabel}${RESET}${borderCol}${h}${br}${RESET}`,
      width,
    ),
  );

  return lines;
}

function renderBox(
  svc: Service,
  width: number,
  height: number,
  isFocused: boolean,
): string {
  return getBoxLines(svc, width, height, isFocused).join("\n") + "\n";
}

function renderHelpOverlay(width: number, height: number): string {
  const entries = [
    "",
    `${CC_BLUE_BG}${CC_INK}${BOLD} CRAYON CASE // DEV TUI SHORTCUTS ${RESET}`,
    "",
    `${CC_YELLOW}[Tab]${RESET}             Switch focus between API & WEB panes`,
    `${CC_YELLOW}[1] / [2]${RESET}         Jump to Go Gin API (1) or Nuxt 3 Web (2)`,
    `${CC_YELLOW}[↑ / ↓] [k / j]${RESET}   Scroll logs up / down (3 lines)`,
    `${CC_YELLOW}[PgUp / PgDn]${RESET}     Fast scroll (15 lines)`,
    `${CC_YELLOW}[End / G]${RESET}         Jump to latest log & resume auto-scroll`,
    `${CC_YELLOW}[c]${RESET}               Clear logs in active pane`,
    `${CC_YELLOW}[r] / [R]${RESET}         Restart active service / BOTH services`,
    `${CC_YELLOW}[v]${RESET}               Cycle layout (split-h / split-v / full)`,
    `${CC_YELLOW}[o]${RESET}               Open http://localhost:3000 in browser`,
    `${CC_YELLOW}[?] / [h]${RESET}         Toggle this help panel`,
    `${CC_ROSE}[q] / [Ctrl+C]${RESET}    Quit TUI and stop all dev servers`,
    "",
    `${CC_MINT}${BOLD}Press any key to return to live logs...${RESET}`,
  ];

  const innerW = Math.max(10, width - 4);
  const innerH = Math.max(1, height - 2);
  const out: string[] = [];

  out.push(`${CC_BLUE}${BOLD}╔${"═".repeat(Math.max(0, width - 2))}╗${RESET}`);
  for (let i = 0; i < innerH; i++) {
    const line = truncateString(entries[i] || "", innerW);
    const pad = " ".repeat(Math.max(0, innerW - stripAnsi(line).length));
    out.push(`${CC_BLUE}${BOLD}║${RESET} ${line}${pad} ${CC_BLUE}${BOLD}║${RESET}`);
  }
  out.push(`${CC_BLUE}${BOLD}╚${"═".repeat(Math.max(0, width - 2))}╝${RESET}`);

  return out.join("\n") + "\n";
}

function setupInput() {
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
  }
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  process.stdin.on("data", (key: string) => {
    if (showHelp) {
      showHelp = false;
      scheduleRender();
      return;
    }

    if (key === "\u0003" || key === "q" || key === "Q") {
      cleanupAndExit();
      return;
    }

    if (key === "?" || key === "h") {
      showHelp = true;
      scheduleRender();
      return;
    }

    const currentSvc = services[activePane];

    if (key === "\t") {
      activePane = activePane === "backend" ? "frontend" : "backend";
      scheduleRender();
      return;
    }
    if (key === "1") {
      activePane = "backend";
      scheduleRender();
      return;
    }
    if (key === "2") {
      activePane = "frontend";
      scheduleRender();
      return;
    }
    if (key === "v" || key === "V") {
      if (viewMode === "split-h") viewMode = "split-v";
      else if (viewMode === "split-v") viewMode = "full";
      else viewMode = "split-h";
      scheduleRender();
      return;
    }
    if (key === "o" || key === "O") {
      openBrowser("http://localhost:3000");
      return;
    }
    if (key === "c" || key === "C") {
      currentSvc.logs = [];
      currentSvc.scrollOffset = 0;
      currentSvc.autoScroll = true;
      scheduleRender();
      return;
    }
    if (key === "r") {
      startService(activePane, true);
      return;
    }
    if (key === "R") {
      startService("backend", true);
      startService("frontend", true);
      return;
    }
    if (key === "\x1b[A" || key === "k") {
      currentSvc.autoScroll = false;
      currentSvc.scrollOffset = Math.min(
        currentSvc.scrollOffset + 3,
        Math.max(0, currentSvc.logs.length - 5),
      );
      scheduleRender();
      return;
    }
    if (key === "\x1b[B" || key === "j") {
      currentSvc.scrollOffset = Math.max(0, currentSvc.scrollOffset - 3);
      if (currentSvc.scrollOffset === 0) currentSvc.autoScroll = true;
      scheduleRender();
      return;
    }
    if (key === "\x1b[5~") {
      currentSvc.autoScroll = false;
      currentSvc.scrollOffset = Math.min(
        currentSvc.scrollOffset + 15,
        Math.max(0, currentSvc.logs.length - 5),
      );
      scheduleRender();
      return;
    }
    if (key === "\x1b[6~") {
      currentSvc.scrollOffset = Math.max(0, currentSvc.scrollOffset - 15);
      if (currentSvc.scrollOffset === 0) currentSvc.autoScroll = true;
      scheduleRender();
      return;
    }
    if (key === "\x1b[F" || key === "G") {
      currentSvc.scrollOffset = 0;
      currentSvc.autoScroll = true;
      scheduleRender();
    }
  });
}

function init() {
  process.stdout.write(ALT_BUFFER_ON + CURSOR_HIDE + CLEAR_SCREEN);

  setupInput();
  process.stdout.on("resize", scheduleRender);
  process.on("SIGINT", cleanupAndExit);
  process.on("SIGTERM", cleanupAndExit);
  process.on("exit", () => {
    process.stdout.write(CURSOR_SHOW + ALT_BUFFER_OFF + RESET);
  });

  startService("backend");
  startService("frontend");

  healthTimer = setInterval(checkHealth, 2000);
  clockTimer = setInterval(scheduleRender, 1000);
}

init();
