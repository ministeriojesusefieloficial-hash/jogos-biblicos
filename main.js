const {app,BrowserWindow,screen,dialog}=require('electron')
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required')
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1200,height:800,autoHideMenuBar:true})
 w.webContents.setWindowOpenHandler(()=>{
  const main=screen.getPrimaryDisplay(),ext=screen.getAllDisplays().find(d=>d.id!==main.id)
  return {action:'allow',overrideBrowserWindowOptions:{autoHideMenuBar:true,...(ext?{x:ext.bounds.x,y:ext.bounds.y,fullscreen:true}:{width:960,height:600})}}
 })
 w.on('close',e=>{if(dialog.showMessageBoxSync(w,{type:'question',buttons:['Continuar no app','Fechar'],defaultId:0,cancelId:0,message:'Deseja fechar o Jogos Bíblicos?',detail:'O placar fica salvo.'})!==1)e.preventDefault()})
 w.on('closed',()=>app.quit())
 w.loadFile('index.html')
})
