const {app,BrowserWindow,screen,dialog,ipcMain}=require('electron')
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url')
ipcMain.handle('escolher',async()=>{const r=await dialog.showOpenDialog({properties:['openDirectory']});return r.canceled?null:r.filePaths[0]})
ipcMain.handle('ler',(e,p)=>{try{return fs.readdirSync(p).filter(f=>/\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f)).sort((a,b)=>a.localeCompare(b,'pt',{numeric:true})).map(f=>({n:f.replace(/\.\w+$/,''),u:pathToFileURL(path.join(p,f)).href}))}catch(x){return []}})
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required')
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1200,height:800,autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.js')}})
 w.webContents.setWindowOpenHandler(()=>{
  const main=screen.getPrimaryDisplay(),ext=screen.getAllDisplays().find(d=>d.id!==main.id)
  return {action:'allow',overrideBrowserWindowOptions:{autoHideMenuBar:true,...(ext?{x:ext.bounds.x,y:ext.bounds.y,fullscreen:true}:{width:960,height:600})}}
 })
 w.on('close',e=>{if(dialog.showMessageBoxSync(w,{type:'question',buttons:['Continuar no app','Fechar'],defaultId:0,cancelId:0,message:'Deseja fechar o Jogos Bíblicos?',detail:'O placar fica salvo.'})!==1)e.preventDefault()})
 w.on('closed',()=>app.quit())
 w.loadFile('index.html')
})
