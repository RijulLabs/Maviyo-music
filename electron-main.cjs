const { app, BrowserWindow, Tray, Menu, nativeImage, shell } = require("electron");
const path = require("node:path");

let mainWindow;
let tray;
let quitting = false;

const traySvg = "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#15201a'/><path d='M6 7h5v18H6zm8 6h5v12h-5zm8-4h5v16h-5z' fill='#c8f169'/></svg>";
const trayImage = nativeImage.createFromDataURL("data:image/svg+xml;charset=utf-8," + encodeURIComponent(traySvg));

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 760,
    minHeight: 560,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#090c0f",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      backgroundThrottling: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, "index.html"));
  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^(https?:|mailto:|tel:)/i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (/^(https?:|mailto:|tel:)/i.test(url)) {
      event.preventDefault();
      shell.openExternal(url).catch(() => {});
    }
  });
  mainWindow.on("close", event => {
    if (!quitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });
  mainWindow.on("closed", () => { mainWindow = null; });
}

function createTray() {
  tray = new Tray(trayImage);
  tray.setToolTip("Maviyo Music — playing in the background");
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: "Show Maviyo Music", click: () => { if (!mainWindow) createWindow(); else { mainWindow.show(); mainWindow.focus(); } } },
    { type: "separator" },
    { label: "Exit Maviyo Music", click: () => { quitting = true; app.quit(); } }
  ]));
  tray.on("double-click", () => { if (mainWindow) { mainWindow.show(); mainWindow.focus(); } });
}

app.setAppUserModelId("com.rijullabs.maviyo");
app.whenReady().then(() => {
  createWindow();
  createTray();
  app.on("activate", () => { if (mainWindow) mainWindow.show(); else createWindow(); });
});
app.on("before-quit", () => { quitting = true; });
app.on("window-all-closed", () => { /* Keep the tray app alive for background audio. */ });
