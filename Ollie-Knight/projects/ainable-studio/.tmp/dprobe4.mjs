import { createRequire } from 'node:module'
import os from 'node:os'; import path from 'node:path'; import fs from 'node:fs'
import { startBrowser } from '../build/feature-stubs.mjs'
process.env.KS_DRIVE_CONFIG_DIR = path.join(os.homedir(), '.drive-mcp')
const require = createRequire(import.meta.url)
const drive = require('../app/main/drive.js')
const S = '/private/tmp/claude-501/-Users-oliverknight-Jarvis-clients-Ollie/7e6afd16-2793-476b-ab8c-436f1fc63ea1/scratchpad/dr'
const sleep = ms => new Promise(r => setTimeout(r, ms))
const folder = await drive.createFolder(`Knight Studio probe ${Date.now()} (safe to delete)`)
try {
  const v = await drive.uploadVideo({ filePath: S + '/ks-playback-test.mp4', folderId: folder.id })
  const t0 = Date.now()
  let ready = false
  for (let i = 0; i < 90 && !ready; i++) { ready = await drive.playable(v.id); if (!ready) await sleep(10000) }
  console.log('playable after', Math.round((Date.now() - t0) / 1000), 's:', ready)
  const b = await startBrowser()
  for (const [label, q] of [['play', ''], ['t15', '?t=15']]) {
    const page = await b.open(`https://drive.google.com/file/d/${v.id}/preview${q}`)
    await sleep(6000)
    await page.shot(`.tmp/shot-drive-player-${label}-before.png`)
    await page.click(640, 400)
    await sleep(6000)
    await page.shot(`.tmp/shot-drive-player-${label}-after.png`)
    await page.close()
  }
  await b.close()
} finally { await drive.deleteFile(folder.id); console.log('deleted') }
