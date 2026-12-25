import createDesktopShortcuts from 'create-desktop-shortcuts'
import { desktopPath } from '$electron/configs/index.js'
import { extraResolve } from '$root/electron/process/resources.js'

export default {
  createShortcuts(options = {}) {
    const desktopShortcuts = createDesktopShortcuts({
      windows: {
        // Reuse the desktop path Electron already resolved. Otherwise
        // create-desktop-shortcuts queries it through Windows PowerShell,
        // which garbles non-ASCII desktop paths (e.g. localized folders).
        outputPath: desktopPath,
        ...options,
        VBScriptPath: extraResolve('win/vbs/create-desktop-shortcuts.vbs'),
        filePath: process.execPath,
      },
      linux: {
        outputPath: desktopPath,
        ...options,
        chmod: true,
        filePath: process.execPath,
      },
    })

    return desktopShortcuts
  },
}
