const { app, BrowserWindow } = require('electron')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1600,
    height: 1000
  })

  win.loadURL('https://transit-planner-web.vercel.app/')
}

app.whenReady().then(() => {
  createWindow()
})