import { createRequire } from 'node:module'
import os from 'node:os'; import path from 'node:path'; import fs from 'node:fs'
import { startBrowser, startViewer } from '../build/feature-stubs.mjs'
process.env.KS_DRIVE_CONFIG_DIR = path.join(os.homedir(), '.drive-mcp')
const require = createRequire(import.meta.url)
const drive = require('../app/main/drive.js')
const S = '/private/tmp/claude-501/-Users-oliverknight-Jarvis-clients-Ollie/7e6afd16-2793-476b-ab8c-436f1fc63ea1/scratchpad/dr'
const folder = await drive.createFolder(`Knight Studio probe ${Date.now()} (safe to delete)`)
try {
  const v = await drive.uploadVideo({ filePath: S + '/ks-playback-test.mp4', folderId: folder.id })
  const img = await drive.putSmall({ name: 'p.jpg', bytes: fs.readFileSync(new URL('../build/icon.png', import.meta.url)), mimeType: 'image/png', folderId: folder.id })
  const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'
  const u = id => `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`
  const tryIt = async (label, url, headers) => { const r = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': UA, ...headers } }); console.log(label.padEnd(26), r.status, r.headers.get('content-type'), r.headers.get('content-range') || '') ; await r.arrayBuffer() }
  await tryIt('video element headers', u(v.id), { 'Sec-Fetch-Mode': 'no-cors', 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Dest': 'video', Range: 'bytes=0-999' })
  await tryIt('img element headers', u(img.id), { 'Sec-Fetch-Mode': 'no-cors', 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Dest': 'image' })
  const viewer = await startViewer(new URL('..', import.meta.url).pathname.replace(/\/$/, ''))
  const b = await startBrowser()
  const page = await b.open(viewer.base + '/d?m=xxxxxxxxxxxx')
  await new Promise(r => setTimeout(r, 1200))
  console.log('browser:', JSON.stringify(await page.evaluate(String(async ({ vu, iu }) => {
    const w = ms => new Promise(r => setTimeout(r, ms))
    const v = document.createElement('video'); v.muted = true; v.src = vu; document.body.appendChild(v)
    const i = new Image(); i.src = iu; document.body.appendChild(i)
    let err = null
    try { await v.play() } catch (e) { err = e.message }
    await w(4000)
    v.currentTime = 15; await w(2500)
    return { t: v.currentTime, dur: v.duration, w: v.videoWidth, err, mediaErr: v.error?.message || null, img: i.naturalWidth }
  }), { vu: u(v.id), iu: u(img.id) })))
  console.log('errors:', page.errors.filter(e => !/xxxxxxxx|404/.test(e)).slice(0, 3))
  await page.close(); await b.close(); viewer.close()
} finally { await drive.deleteFile(folder.id); console.log('deleted') }
