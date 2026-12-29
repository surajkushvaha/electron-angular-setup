import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electron', {
    sendMessage: (channel: string, data: unknown) => ipcRenderer.send(channel, data),
    getData: (channel: string) => ipcRenderer.invoke(channel),
    onDataUpdate: (callback: (...args: unknown[]) => void) => ipcRenderer.on('update-data', callback)
});
