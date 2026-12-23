const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('ssdc', {
  accountStatus: () => ipcRenderer.invoke('account:status'),
  createAccount: password => ipcRenderer.invoke('account:create', password),
  login: password => ipcRenderer.invoke('account:login', password),
  exportBackupPath: () => ipcRenderer.invoke('backup:export')
});
