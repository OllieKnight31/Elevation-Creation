import { startSupabase } from '../build/supabase-local.mjs'
import { createRequire } from 'node:module'
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'
process.env.HOME = fs.mkdtempSync(path.join(os.tmpdir(), 'ks-sm-'))
const require = createRequire(import.meta.url)
const db = require('../app/main/databases.js')
const sb = await startSupabase()
try {
  db.save('supabase', { url: sb.url, key: sb.serviceKey, table: 'videos' })
  let r = await db.test('supabase'); console.log('before sql:', r.ok, r.steps.at(-1).detail.slice(0, 90))
  console.log(sb.sql(db.status().supabase.sql).trim() || 'sql ran')
  await new Promise(r => setTimeout(r, 600))
  r = await db.test('supabase'); console.log('after sql:', r.ok, r.steps.map(s => s.ok ? '✓' : '✗ ' + s.detail).join(' '))
  const h = k => ({ apikey: k, Authorization: `Bearer ${k}`, 'Content-Type': 'application/json' })
  const rpc = (k, fn, body) => fetch(`${sb.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: h(k), body: JSON.stringify(body) }).then(async x => [x.status, (await x.text()).slice(0, 140)])
  console.log('anon record:', await rpc(sb.anonKey, 'ks_record_view', { p_video: 'abc', p_session: 's1', p_seconds: 10, p_duration: 40 }))
  console.log('anon record again (more):', await rpc(sb.anonKey, 'ks_record_view', { p_video: 'abc', p_session: 's1', p_seconds: 30, p_duration: 40 }))
  console.log('anon record lower (kept):', await rpc(sb.anonKey, 'ks_record_view', { p_video: 'abc', p_session: 's1', p_seconds: 5, p_duration: 40 }))
  console.log('anon record over-long (capped):', await rpc(sb.anonKey, 'ks_record_view', { p_video: 'abc', p_session: 's2', p_seconds: 999, p_duration: 40 }))
  console.log('service stats:', await rpc(sb.serviceKey, 'ks_video_stats', { p_video: 'abc' }))
  console.log('anon stats (must be refused):', await rpc(sb.anonKey, 'ks_video_stats', { p_video: 'abc' }))
  const get = (k, t) => fetch(`${sb.url}/rest/v1/${t}?select=*`, { headers: h(k) }).then(async x => [x.status, (await x.text()).slice(0, 100)])
  console.log('anon read views (must be empty):', await get(sb.anonKey, 'video_views'))
  console.log('anon read videos (must be empty):', await get(sb.anonKey, 'videos'))
  console.log('anon insert views directly (must fail):', await fetch(`${sb.url}/rest/v1/video_views`, { method: 'POST', headers: h(sb.anonKey), body: JSON.stringify({ video: 'x', session: 'y' }) }).then(async x => [x.status, (await x.text()).slice(0, 90)]))
  console.log('service read views:', await get(sb.serviceKey, 'video_views'))
  console.log('sql twice:', sb.sql(db.status().supabase.sql).trim() || 'ok, re-runnable')
} finally { await sb.close() }
