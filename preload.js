const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('pastas',{escolher:()=>ipcRenderer.invoke('escolher'),ler:p=>ipcRenderer.invoke('ler',p)})
