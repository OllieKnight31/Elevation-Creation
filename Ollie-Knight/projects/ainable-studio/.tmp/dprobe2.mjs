import { createRequire } from 'node:module'
import os from 'node:os'; import path from 'node:path'
process.env.KS_DRIVE_CONFIG_DIR = path.join(os.homedir(), '.drive-mcp')
const require = createRequire(import.meta.url)
const drive = require('../app/main/drive.js')
const folder = await drive.createFolder(`Knight Studio probe ${Date.now()} (safe to delete)`)
try {
  const f = await drive.putSmall({ name: 'probe.json', bytes: '{"hello":"world"}', mimeType: 'application/json', folderId: folder.id })
  const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'
  const tryIt = async (label, url, headers) => { const r = await fetch(url, { redirect: 'manual', headers }); console.log(label.padEnd(34), r.status, '| acao:', r.headers.get('access-control-allow-origin'), '| type:', r.headers.get('content-type'), '| loc:', (r.headers.get('location') || '').slice(0, 70), '|', (await r.text()).slice(0, 30).replace(/\s+/g, ' ')) }
  const u1 = `https://drive.usercontent.google.com/download?id=${f.id}&export=download&confirm=t`
  await tryIt('origin only', u1, { Origin: 'https://sop-studio-watch.vercel.app' })
  await tryIt('origin + UA', u1, { Origin: 'https://sop-studio-watch.vercel.app', 'User-Agent': UA })
  await tryIt('origin + UA + sec-fetch', u1, { Origin: 'https://sop-studio-watch.vercel.app', 'User-Agent': UA, 'Sec-Fetch-Mode': 'cors', 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Dest': 'empty' })
  await tryIt('origin http://127.0.0.1 + UA', u1, { Origin: 'http://127.0.0.1:5000', 'User-Agent': UA })
  await tryIt('no origin + UA', u1, { 'User-Agent': UA })
  await tryIt('uc?export=view + UA', `https://drive.google.com/uc?export=view&id=${f.id}`, { Origin: 'https://sop-studio-watch.vercel.app', 'User-Agent': UA })
  await tryIt('usercontent export=view', `https://drive.usercontent.google.com/download?id=${f.id}&export=view`, { Origin: 'https://sop-studio-watch.vercel.app', 'User-Agent': UA })
  await tryIt('usercontent no export', `https://drive.usercontent.google.com/download?id=${f.id}`, { Origin: 'https://sop-studio-watch.vercel.app', 'User-Agent': UA })
  await tryIt('thumbnail', `https://drive.google.com/thumbnail?id=${f.id}&sz=w1000`, { 'User-Agent': UA })
} finally { await drive.deleteFile(folder.id); console.log('deleted') }
