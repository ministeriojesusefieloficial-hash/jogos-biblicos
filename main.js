const {app,BrowserWindow,screen}=require('electron')
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required')
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1200,height:800,autoHideMenuBar:true})
 w.webContents.setWindowOpenHandler(()=>{
  const main=screen.getPrimaryDisplay(),ext=screen.getAllDisplays().find(d=>d.id!==main.id)
  return {action:'allow',overrideBrowserWindowOptions:{autoHideMenuBar:true,...(ext?{x:ext.bounds.x,y:ext.bounds.y,fullscreen:true}:{width:960,height:600})}}
 })
 w.on('closed',()=>app.quit())
 w.loadFile('index.html')
})
