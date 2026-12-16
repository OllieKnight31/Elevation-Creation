import { createRequire } from 'node:module'
import os from 'node:os'; import path from 'node:path'
import { startBrowser, startViewer } from '../build/feature-stubs.mjs'
process.env.KS_DRIVE_CONFIG_DIR = path.join(os.homedir(), '.drive-mcp')
const require = createRequire(import.meta.url)
const drive = require('../app/main/drive.js')
const folder = await drive.createFolder(`Knight Studio probe ${Date.now()} (safe to delete)`)
try {
  const f = await drive.putSmall({ name: 'probe.json', bytes: '{"hello":"world"}', mimeType: 'application/json', folderId: folder.id })
  const url = `https://drive.usercontent.google.com/download?id=${f.id}&export=download&confirm=t`
  const r = await fetch(url, { redirect: 'manual', headers: { Origin: 'http://127.0.0.1:1234' } })
  console.log('node:', r.status, r.headers.get('location')?.slice(0, 80), r.headers.get('access-control-allow-origin'), r.headers.get('content-type'))
  const viewer = await startViewer(new URL('..', import.meta.url).pathname.replace(/\/$/, ''))
  const b = await startBrowser()
  const page = await b.open(viewer.base + '/d?m=xxxxxxxxxxxx')
  await new Promise(r => setTimeout(r, 1500))
  for (const opts of ['{}', "{cache:'no-store'}"]) {
    console.log('browser', opts, await page.evaluate(`async (u) => { try { const r = await fetch(u, ${opts}); return r.status + ' ' + (await r.text()).slice(0,40) } catch (e) { return 'ERR ' + e.message } }`, url))
  }
  console.log('errors:', page.errors.slice(0, 4))
  await page.close(); await b.close(); viewer.close()
} finally { await drive.deleteFile(folder.id); console.log('deleted') }
