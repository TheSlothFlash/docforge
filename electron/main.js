// ============================================================
// DocForge — Electron Main Process
// Starts Next.js programmatically within Electron (no child process)
// ============================================================

const { app, BrowserWindow, shell, dialog } = require("electron");
const path = require("path");
const { createServer } = require("http");

// Determine the app root directory
// In development: the project root
// In production: resources/app.asar (Electron handles asar transparently)
const isDev = process.env.NODE_ENV === "development" || !app.isPackaged;
const serverPath = isDev
  ? path.join(__dirname, "..")
  : path.join(__dirname, "..");

let mainWindow = null;
let httpServer = null;

async function startServer() {
  return new Promise((resolve, reject) => {
    if (isDev) {
      // In dev, assume Next.js dev server is already running on port 3000
      resolve(3000);
      return;
    }

    try {
      // Load Next.js programmatically — runs INSIDE the Electron process
      // so it can read from the asar archive without issues
      const NextServer = require("next");
      const nextApp = NextServer.default
        ? NextServer.default({ dev: false, dir: serverPath, port: 3000 })
        : NextServer({ dev: false, dir: serverPath, port: 3000 });

      const handle = nextApp.getRequestHandler();

      nextApp
        .prepare()
        .then(() => {
          httpServer = createServer((req, res) => {
            handle(req, res);
          });

          httpServer.on("error", (err) => {
            console.error("[server] Error:", err);
            reject(err);
          });

          httpServer.listen(3000, () => {
            console.log("[server] Next.js ready on http://localhost:3000");
            resolve(3000);
          });
        })
        .catch((err) => {
          console.error("[server] Failed to prepare Next.js:", err);
          reject(err);
        });
    } catch (err) {
      console.error("[server] Failed to load Next.js:", err);
      reject(err);
    }
  });
}

async function createWindow() {
  let port;

  try {
    port = await startServer();
  } catch (err) {
    console.error("[main] Server failed to start:", err);
    dialog.showErrorBox(
      "启动失败",
      `无法启动 DocForge 服务器。\n\n错误: ${err.message}\n\n请尝试重新安装应用。`
    );
    app.quit();
    return;
  }

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 800,
    minHeight: 600,
    title: "DocForge — 长文转可视化图表",
    icon: path.join(__dirname, "..", "public", "icon.png"),
    show: false, // Don't show until ready
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Show window when content is ready (avoid white flash)
  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  const url = `http://localhost:${port}`;

  mainWindow.loadURL(url).catch((err) => {
    console.error("[main] Failed to load URL:", err);
    dialog.showErrorBox(
      "加载失败",
      `无法加载应用界面。\n\n请检查端口 3000 是否被占用。\n\n错误: ${err.message}`
    );
  });

  // Open external links in browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  if (isDev) {
    mainWindow.webContents.openDevTools({ mode: "detach" });
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (httpServer) {
    httpServer.close();
    httpServer = null;
  }
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.on("before-quit", () => {
  if (httpServer) {
    httpServer.close();
    httpServer = null;
  }
});
