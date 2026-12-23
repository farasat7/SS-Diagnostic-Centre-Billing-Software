const { app, BrowserWindow, ipcMain, safeStorage, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

let win;
const authPath = () => path.join(app.getPath('userData'), 'account.dat');

function readAccount() {
  try {
    const raw = fs.readFileSync(authPath());
    const data = safeStorage.isEncryptionAvailable()
      ? JSON.parse(safeStorage.decryptString(raw))
      : JSON.parse(raw.toString('utf8'));
    return data;
  } catch { return null; }
}
function writeAccount(data) {
  const raw = Buffer.from(JSON.stringify(data));
  const saved = safeStorage.isEncryptionAvailable()
    ? safeStorage.encryptString(raw.toString('utf8'))
    : raw;
  fs.writeFileSync(authPath(), saved);
}
function passwordHash(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}
function makeWindow() {
  win = new BrowserWindow({
    width: 1360, height: 900, minWidth: 1050, minHeight: 700,
    title: 'S S Diagnostic Centre',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'SS_Diagnostic_Centre.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile('login.html');
}
app.whenReady().then(makeWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) makeWindow(); });

ipcMain.handle('account:status', () => ({ exists: !!readAccount() }));
ipcMain.handle('account:create', (_e, password) => {
  if (readAccount()) return { ok: false, message: 'An administrator account already exists.' };
  if (typeof password !== 'string' || password.length < 8)
    return { ok: false, message: 'Use at least 8 characters for the password.' };
  const salt = crypto.randomBytes(16).toString('hex');
  writeAccount({ salt, hash: passwordHash(password, salt), createdAt: new Date().toISOString() });
  return { ok: true };
});
ipcMain.handle('account:login', (_e, password) => {
  const account = readAccount();
  if (!account) return { ok: false, message: 'Create the administrator password first.' };
  if (typeof password !== 'string') return { ok: false, message: 'Enter your password.' };
  const actual = Buffer.from(passwordHash(password, account.salt), 'hex');
  const expected = Buffer.from(account.hash, 'hex');
  const ok = actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  if (!ok) return { ok: false, message: 'Incorrect password.' };
  win.loadFile('billing.html');
  return { ok: true };
});
ipcMain.handle('backup:export', async () => {
  const result = await dialog.showSaveDialog(win, {
    title: 'Export S S Diagnostic Centre backup',
    defaultPath: `SS_Diagnostic_Centre_Backup_${new Date().toISOString().slice(0,10)}.json`,
    filters: [{ name: 'JSON Backup', extensions: ['json'] }]
  });
  return result.canceled ? { ok: false } : { ok: true, path: result.filePath };
});
