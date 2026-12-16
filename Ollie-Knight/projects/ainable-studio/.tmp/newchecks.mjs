
/* ============================================================ the newer features */
// Share pages, view counts, embed, summary and chapters, written SOP, filler words,
// templates and the webhook — on a recording of someone explaining a procedure.

const spoken = makeSpokenProject({ lib, template, ffmpeg })
await send('Page.enable')
await send('Page.reload')
await sleep(3000)
await run(HELPERS)
await run(`() => { window.__t.dbCard = ${dbCard}; return true }`)
const SP = spoken.id
const note = (area, name, ok, detail = '') => { results.push({ area, name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${area.padEnd(14)} ${name}${detail ? `  — ${detail}` : ''}`) }

/* ---------------------------------------------------------------------- webhook */

await check('Webhook', 'a bad address is refused with a reason', String(async () => {
  const { w, find, click, setValue, txt, settingsTab } = window.__t
  await settingsTab('Webhook')
  const card = document.querySelector('[data-conn="webhook"]')
  const video = !!card.querySelector('.tutorial video')
  setValue(card.querySelector('[data-field=url]'), 'ftp://example.com/hook'); await w(150)
  click(find('.btn', 'Save', card)); await w(500)
  const err = txt(card.querySelector('.notice.err'))
  return { ok: /https:\/\//.test(err) && video && card.querySelectorAll('.guide li').length === 4, detail: err }
}))

await check('Webhook', 'save, send a test: delivered, signed, marked Working', String(async (url) => {
  const { w, find, click, setValue, txt, waitFor } = window.__t
  const card = () => document.querySelector('[data-conn="webhook"]')
  setValue(card().querySelector('[data-field=url]'), url); setValue(card().querySelector('[data-field=secret]'), 'sweep-secret'); await w(150)
  click(card().querySelector('[data-act=webhook-test]'))
  await waitFor(() => card().querySelector('.notice.ok b, .notice.err b'))
  const st = await window.knight.webhook.status()
  return { ok: /is working/.test(txt(card().querySelector('.notice.ok b'))) && txt(card().querySelector('[data-conn-state]')) === 'Working' && st.hasSecret && st.url === url, detail: txt(card().querySelector('.notice')) }
}), receiver.url)
{
  const got = receiver.state.got.at(-1)
  const v = got?.json?.video || {}
  note('Webhook', 'the test message carries every field and a valid signature',
    got?.json?.event === 'test' && receiver.signed(got, 'sweep-secret') && got.headers['x-knight-event'] === 'test' &&
    ['title', 'folder', 'fileName', 'durationSeconds', 'driveLink', 'shareLink', 'embedCode', 'summary', 'chapters', 'chaptersText', 'transcript'].every(k => k in v) && v.chapters.length === 2,
    `event=${got?.json?.event} fields=${Object.keys(v).length}`)
}

receiver.state.status = 500
await check('Webhook', 'an address that answers with an error is reported, and un-proves the connection', String(async () => {
  const { find, click, txt, waitFor, w } = window.__t
  const card = () => document.querySelector('[data-conn="webhook"]')
  click(card().querySelector('[data-act=webhook-test]')); await w(300)
  await waitFor(() => card().querySelector('.notice.err b'))
  const out = { ok: /HTTP 500/.test(txt(card().querySelector('.notice.err'))) && /not tested yet/.test(txt(card().querySelector('[data-conn-state]'))), detail: txt(card().querySelector('.notice.err')).slice(0, 110) }
  return out
}))
receiver.state.status = 200
await check('Webhook', 'switch off and on, then working again', String(async () => {
  const { w, click, txt, toggle, waitFor } = window.__t
  const card = () => document.querySelector('[data-conn="webhook"]')
  toggle('Tell the webhook about every export', card()); await w(400)
  const off = (await window.knight.webhook.status()).auto === false
  toggle('Tell the webhook about every export', card()); await w(400)
  click(card().querySelector('[data-act=webhook-test]')); await w(300)
  await waitFor(() => card().querySelector('.notice.ok b'))
  return { ok: off && (await window.knight.webhook.status()).auto === true && txt(card().querySelector('[data-conn-state]')) === 'Working' }
}))

/* ------------------------------------------------------------------ share pages */

if (!sb) {
  note('Share', 'local database available for the share page checks', false, 'brew install postgresql@17 postgrest')
} else {
  sb.createBucket('videos', false)        // exists, but not public yet
  const shareTest = (name, expectOk, pattern, extra) => check('Share', name, String(async ({ expectOk, pattern, anonKey }) => {
    const { w, click, setValue, txt, settingsTab, waitFor } = window.__t
    await settingsTab('Share pages')
    const card = () => document.querySelector('[data-conn="share"]')
    if (anonKey) { setValue(card().querySelector('[data-field=anonKey]'), anonKey); await w(150) }
    click(card().querySelector('[data-act=share-test]')); await w(500)
    await waitFor(() => !/Testing/.test(txt(card().querySelector('[data-act=share-test]'))) && card().querySelector('.notice.ok b, .notice.err b'), 40000)
    const ok = !!card().querySelector('.notice.ok b')
    const all = txt(card().querySelector('.notice.ok, .notice.err'))
    const passed = card().querySelectorAll('.notice .perm-dot.on').length
    return { ok: ok === expectOk && new RegExp(pattern).test(all), detail: `${passed} steps passed · ${txt(card().querySelector('[data-conn-state]'))} · ${all.slice(-150)}` }
  }), { expectOk, pattern, ...extra })

  await check('Share', 'setup screen: tutorial video, five steps, table setup to copy', String(async ({ url, key }) => {
    const { w, txt, settingsTab, click } = window.__t
    await window.knight.databases.save('supabase', { url, key, table: 'videos', upload: false, bucket: 'videos' })
    await settingsTab('Databases'); await settingsTab('Share pages')
    const card = document.querySelector('[data-conn="share"]')
    click(card.querySelector('[data-act=share-sql]')); await w(300)
    const sql = (await window.knight.databases.status()).supabase.sql
    return { ok: !!card.querySelector('.tutorial video') && card.querySelectorAll('.guide li').length === 5 && /Done — connected/.test(txt(card)) && /ks_record_view/.test(sql) && /enable row level security/.test(sql), detail: txt(card.querySelector('[data-conn-state]')) }
  }), { url: sb.url, key: sb.serviceKey })

  await shareTest('a bucket that is not public is caught, with the fix', false, 'switch on “Public bucket”')
  sb.setPublic('videos', true)
  await shareTest('a missing public key is caught, with the fix', false, 'Paste the public key')
  await shareTest('a view counter that was never set up is caught, with the fix', false, 'has not been set up', { anonKey: sb.anonKey })
  const SQL = await run(String(async () => (await window.knight.databases.status()).supabase.sql))
  sb.sql(SQL)                              // what the person does in the SQL Editor
  await sleep(900)
  await shareTest('passes once the table setup has been run: all seven steps', true, 'Share pages are working')
  sb.sql('alter table public.video_views disable row level security')
  await sleep(300)
  await shareTest('a public key that could read the view list is caught', false, 'can read the list of views')
  sb.sql(SQL)                              // running the setup again repairs it
  await sleep(900)
  await shareTest('running the table setup again repairs it', true, 'counting views')
  note('Share', 'the test cleaned up after itself', sb.files().length === 0 && sb.sql('select count(*) from public.video_views').trim() === '0', `files=${sb.files().length}`)

  await check('Share', 'a wrong share page address is refused; a custom one saves and resets', String(async () => {
    const { w, find, click, setValue, txt } = window.__t
    const card = () => document.querySelector('[data-conn="share"]')
    click(find('.btn', 'Show advanced', card())); await w(300)
    setValue(card().querySelector('[data-field=viewer]'), 'not a link'); click(find('.btn', 'Save', card())); await w(500)
    const err = txt(card().querySelector('.notice.err'))
    const before = (await window.knight.share.status()).viewer
    await window.knight.share.save({ viewer: 'https://watch.example.com/' })
    const custom = (await window.knight.share.status())
    await window.knight.share.save({ viewer: '' })
    const after = await window.knight.share.status()
    await window.knight.share.test()
    return { ok: /https:\/\//.test(err) && custom.customViewer === 'https://watch.example.com' && after.customViewer === null && after.viewer === before, detail: err }
  }))
}

await check('AI', 'key saved for the write-up', String(async () => {
  const { closeModal } = window.__t
  await window.knight.ai.setKey('anthropic', 'sk-ant-standin-key')
  await closeModal()
  return (await window.knight.ai.status()).anthropic === true
}))

/* ------------------------------------------------------------- the spoken video */

await check('Editor', 'opens the spoken recording', String(async () => {
  const { w, click, closeTours, all, txt, waitFor } = window.__t
  const card = all('.card').find(c => /Setting up a new client/.test(txt(c)))
  click(card)
  await waitFor(() => document.querySelector('.tl-seg'), 25000)
  await w(1500); await closeTours()
  return { ok: !!document.querySelector('.tl-seg') && /Setting up a new client/.test(document.querySelector('.topbar').textContent) }
}))

await check('Filler words', 'transcribe: the “um”s and “uh”s are heard and highlighted', String(async () => {
  const { w, tool, find, click, waitFor } = window.__t
  await tool('Captions')
  click(find('.panel .btn', 'Transcribe this clip'))
  await waitFor(() => document.querySelector('.panel .transcript'), 300000)
  await w(500)
  const words = document.querySelectorAll('.tword').length
  const fillers = [...document.querySelectorAll('.tword.filler')].map(e => e.textContent)
  const label = document.querySelector('[data-act=remove-fillers]').textContent
  return { ok: words > 80 && fillers.length >= 3 && label.includes(`(${fillers.length})`), detail: `${words} words · fillers: ${fillers.join(' ')}` }
}))

await check('Filler words', 'one press cuts them all; captions lose them; ⌘Z brings them back', String(async (pid) => {
  const { w, click, projectOf, key } = window.__t
  const before = await projectOf(pid)
  const n = document.querySelectorAll('.tword.filler').length
  const dur = () => document.querySelector('.panel-sub, .topbar')?.textContent
  click(document.querySelector('[data-act=remove-fillers]')); await w(700)
  const cut = await projectOf(pid)
  const left = document.querySelectorAll('.tword.filler').length
  const toast = document.querySelector('.stage-status, .status')?.textContent || ''
  const label = document.querySelector('[data-act=remove-fillers]').textContent.trim()
  click(document.querySelector('.tbtn[data-tip-title="Undo"]')); await w(700)
  const undone = await projectOf(pid)
  click(document.querySelector('.tbtn[data-tip-title="Redo"]')); await w(700)
  const redone = await projectOf(pid)
  return {
    ok: before.clips[0].cuts.length === 0 && cut.clips[0].cuts.length >= Math.min(n, 3) && left === 0 && label === 'Remove filler words' &&
      undone.clips[0].cuts.length === 0 && redone.clips[0].cuts.length === cut.clips[0].cuts.length,
    detail: `${n} fillers → ${cut.clips[0].cuts.length} cuts → undo ${undone.clips[0].cuts.length} → redo ${redone.clips[0].cuts.length}`
  }
}), SP)

await check('Filler words', 'cut words are gone from the captions and from what is sent on', String(async (pid) => {
  const { projectOf } = window.__t
  const p = await projectOf(pid)
  const t = await window.knight.transcribe.read(p.clips[0].dir)
  const isFiller = w => ['um', 'umm', 'uh', 'uhh', 'erm', 'er', 'ah', 'hmm', 'hm', 'mm'].includes(w.word.toLowerCase().replace(/[^a-z]/g, ''))
  const fillers = t.words.filter(isFiller)
  const covered = fillers.every(f => p.clips[0].cuts.some(c => f.start >= c.start - 0.05 && f.end <= c.end + 0.05))
  const total = p.clips[0].cuts.reduce((n, c) => n + (c.end - c.start), 0)
  return { ok: fillers.length >= 3 && covered && total > 0.5 && total < 8, detail: `${fillers.length} fillers all inside cuts, ${total.toFixed(1)}s removed` }
}), SP)

/* ------------------------------------------------------------------- templates */

await check('Templates', 'save this look, change the video, apply the template: the look comes back', String(async (pid) => {
  const { w, tool, click, setValue, txt, projectOf, find } = window.__t
  await tool('Style')
  click(window.__t.segButton('Gradient')); await w(250)
  click(document.querySelectorAll('.panel .swatch')[8] || document.querySelectorAll('.panel .swatch')[2]); await w(400)
  await tool('Setup')
  const look = await projectOf(pid)
  setValue(document.querySelector('[data-act=template-name]'), 'Sweep look'); await w(150)
  click(document.querySelector('[data-act=template-save]'))
  for (let i = 0; i < 30 && !/saved/.test(txt(document.querySelector('[data-act=template-note]'))); i++) await w(200)
  const saved = txt(document.querySelector('[data-act=template-note]'))
  const list = await window.knight.templates.list()
  // change the look, then bring it back
  await tool('Style'); click(document.querySelectorAll('.panel .swatch')[0]); await w(500)
  const changed = await projectOf(pid)
  await tool('Setup')
  click(document.querySelector('[data-act=template-apply]')); await w(700)
  const back = await projectOf(pid)
  const same = JSON.stringify(back.background) === JSON.stringify(look.background) && JSON.stringify(back.style) === JSON.stringify(look.style)
  return { ok: /saved/.test(saved) && list.templates.length === 1 && JSON.stringify(changed.background) !== JSON.stringify(look.background) && same && back.clips[0].cuts.length === look.clips[0].cuts.length, detail: `${saved} · look restored=${same} · cuts untouched` }
}), SP)

await check('Templates', 'one undo removes an applied template; saving the same name updates it', String(async (pid) => {
  const { w, click, setValue, txt, projectOf } = window.__t
  const applied = await projectOf(pid)
  click(document.querySelector('.tbtn[data-tip-title="Undo"]')); await w(700)
  const undone = await projectOf(pid)
  click(document.querySelector('.tbtn[data-tip-title="Redo"]')); await w(700)
  setValue(document.querySelector('[data-act=template-name]'), 'sweep LOOK'); await w(150)
  click(document.querySelector('[data-act=template-save]'))
  for (let i = 0; i < 30 && !/updated/.test(txt(document.querySelector('[data-act=template-note]'))); i++) await w(200)
  const list = await window.knight.templates.list()
  return { ok: JSON.stringify(undone.background) !== JSON.stringify(applied.background) && list.templates.length === 1 && /updated/.test(txt(document.querySelector('[data-act=template-note]'))), detail: txt(document.querySelector('[data-act=template-note]')) }
}), SP)

await check('Templates', '“Start every new video with this”: a new video gets the look; delete clears it', String(async (pid) => {
  const { w, click, toggle, projectOf } = window.__t
  const look = await projectOf(pid)
  toggle('Start every new video with this'); await w(500)
  const def = (await window.knight.templates.list()).defaultId
  const fresh = await window.knight.projects.create('Template probe')
  const inherits = JSON.stringify(fresh.background) === JSON.stringify(look.background) && JSON.stringify(fresh.subtitles) === JSON.stringify(look.subtitles) && fresh.clips.length === 0
  await window.knight.projects.delete(fresh.id)
  click(document.querySelector('[data-act=template-delete]')); await w(600)
  const after = await window.knight.templates.list()
  const plain = await window.knight.projects.create('Template probe 2')
  const reverted = JSON.stringify(plain.background) !== JSON.stringify(look.background)
  await window.knight.projects.delete(plain.id)
  return { ok: !!def && inherits && after.templates.length === 0 && after.defaultId === null && reverted && !document.querySelector('[data-act=template-apply]'), detail: `new video inherits=${inherits} · after delete, new video is plain=${reverted}` }
}), SP)

/* -------------------------------------------------- summary, chapters, written SOP */

model.state.mode = 'bad-key'
await check('Write-up', 'a rejected AI key is explained in plain words', String(async () => {
  const { w, tool, click, txt, waitFor } = window.__t
  await tool('Export')
  click(document.querySelector('[data-act=writeup]'))
  await waitFor(() => document.querySelector('[data-act=writeup-error]'), 30000)
  return { ok: /does not accept that API key/.test(txt(document.querySelector('[data-act=writeup-error]'))), detail: txt(document.querySelector('[data-act=writeup-error]')) }
}))
model.state.mode = 'no-credit'
await check('Write-up', 'an AI account with no credit is explained in plain words', String(async () => {
  const { w, click, txt, waitFor } = window.__t
  click(document.querySelector('[data-act=writeup]')); await w(400)
  await waitFor(() => !/Reading/.test(txt(document.querySelector('[data-act=writeup]'))), 30000)
  return { ok: /no credit left/.test(txt(document.querySelector('[data-act=writeup-error]'))), detail: txt(document.querySelector('[data-act=writeup-error]')) }
}))
model.state.mode = 'ok'
model.state.calls.length = 0
await check('Write-up', 'writes a summary and chapters; they can be edited and are saved with the video', String(async (pid) => {
  const { w, click, txt, waitFor, setValue, projectOf } = window.__t
  click(document.querySelector('[data-act=writeup]')); await w(400)
  await waitFor(() => document.querySelector('[data-act=chapters]'), 40000)
  const p = await projectOf(pid)
  const rows = document.querySelectorAll('.chapter-row').length
  setValue(document.querySelectorAll('.chapter-row input')[1], 'Creating the client'); await w(700)
  click(document.querySelectorAll('.chapter-row .chapter-time')[1]); await w(400)
  const edited = await projectOf(pid)
  click(document.querySelector('[data-act=copy-chapters]')); await w(300)
  const copied = /Copied/.test(txt(document.querySelector('[data-act=copy-chapters]')))
  return {
    ok: !!p.ai?.summary && rows === 3 && p.ai.chapters[0].start === 0 && p.ai.steps.length >= 3 && edited.ai.chapters[1].title === 'Creating the client' && copied && !document.querySelector('[data-act=writeup-error]'),
    detail: `${rows} chapters, ${p.ai.steps.length} steps · “${p.ai.summary.slice(0, 60)}…”`
  }
}), SP)
{
  const c = model.state.calls.at(-1)
  const sent = String(c?.body?.messages?.at(-1)?.content || '')
  const lines = [...sent.matchAll(/^\[(\d+)\] (.+)$/gm)]
  note('Write-up', 'the request: right model, structured answer, the edited transcript only (no fillers)',
    !!c && c.key === 'sk-ant-standin-key' && c.body.model === 'claude-opus-5-5' && c.body.output_config.format.type === 'json_schema' && c.body.thinking?.type === 'adaptive' &&
    c.body.fallbacks === 'default' && lines.length >= 6 && !/\b(um|uh)\b[,.]?/i.test(lines.map(l => l[2]).join(' ')) && /Setting up a new client/.test(sent),
    `${lines.length} timed lines, model ${c?.body?.model}`)
}

/* ------------------------------------------------------------------ the export */

await check('Export', 'the hand-off switches are offered', String(async () => {
  const { w, toggle, txt, segButton, click, setValue } = window.__t
  click(segButton('30 fps')); setValue(document.querySelector('.panel select'), 'web'); await w(300)
  const t = toggle('Write these on every export'); await w(500)
  const p = await window.knight.prefs.read()
  const panel = txt(document.querySelector('.panel'))
  return { ok: t.after === true && p.ai.writeUpOnExport === true && /Make a share page after export/.test(panel) && /Tell your webhook about this video/.test(panel) && /Add this video to your databases/.test(panel), detail: '' }
}))

receiver.state.got.length = 0
model.state.calls.length = 0
await check('Export', 'one export: write-up, share page, database row and webhook, each reported', String(async () => {
  const { w, find, click, txt } = window.__t
  click(find('.panel .btn', 'Export MP4'))
  let lines = []
  for (let i = 0; i < 900; i++) {
    await w(1000)
    lines = [...document.querySelectorAll('.panel .val')].map(v => v.textContent)
    if (lines.some(l => /Failed/.test(l))) break
    if (lines.some(l => /^(Exported|Exported and uploaded)$/.test(l)) && lines.some(l => /Webhook/.test(l))) break
  }
  await w(1200)
  lines = [...document.querySelectorAll('.panel .val')].map(v => v.textContent)
  const has = re => lines.some(l => re.test(l))
  return {
    ok: has(/^Exported$/) && has(/✓ Summary and \d chapters written/) && has(/✓ Share page ready/) && has(/✓ Added to Supabase/) && has(/✓ Webhook told/),
    detail: lines.filter(l => /✓|:|Failed/.test(l)).join(' · ').slice(0, 300)
  }
}))

const shared = await run(String(async (pid) => (await window.__t.projectOf(pid)).share), SP)
const exportFile = path.join(out, 'export.mp4')
const exportSize = fs.existsSync(exportFile) ? fs.statSync(exportFile).size : 0
const noFillers = text => !/(^|\s)(um+|uh+|erm)[,.]?(\s|$)/i.test(text || '')
const storeUrl = key => `${sb.url}/storage/v1/object/public/videos/${key}`
const getMeta = async id => { const r = await fetch(`${storeUrl(`share/${id}/meta.json`)}?t=${Date.now()}`); return r.ok ? r.json() : null }

if (sb && shared?.url) {
  const meta = await getMeta(shared.id)
  const files = sb.files().filter(f => f.includes(`share/${shared.id}/`))
  const videoBytes = await fetch(meta?.video || 'http://127.0.0.1:1/').then(r => r.arrayBuffer()).then(b => b.byteLength).catch(() => 0)
  note('Share', 'in storage: the video, a poster and the page’s description, with title, summary, chapters, steps and captions',
    files.length === 3 && videoBytes === exportSize && meta.title === 'Setting up a new client' && meta.chapters.length === 3 && meta.steps.length >= 3 && meta.cues.length > 10 &&
    !!meta.summary && !!meta.poster && meta.count?.key === sb.anonKey && !JSON.stringify(meta).includes(sb.serviceKey) && noFillers(meta.cues.map(c => c.t).join(' ')),
    `${files.length} files · video ${(videoBytes / 1e6).toFixed(1)} MB · ${meta?.cues?.length} caption lines · secret key not published`)

  const row = JSON.parse(sb.sql('select row_to_json(v) from public.videos v order by exported_at desc limit 1') || 'null')
  note('Databases', 'the Supabase row carries the share link, summary, chapters and the edited transcript',
    !!row && row.share_url === shared.url && row.title === 'Setting up a new client' && !!row.summary && /^0:00 Getting started\n/.test(row.chapters) && row.duration_seconds > 30 && noFillers(row.transcript) && /dashboard/.test(row.transcript),
    `share_url ✓ · chapters “${String(row?.chapters).split('\n').join(' | ')}”`)

  const hook = receiver.state.got.at(-1)
  const hv = hook?.json?.video || {}
  note('Webhook', 'the export message carries the share link, embed code, summary, chapters and transcript, signed',
    receiver.state.got.length === 1 && hook.json.event === 'video.exported' && receiver.signed(hook, 'sweep-secret') && hv.shareLink === shared.url && /<iframe /.test(hv.embedCode) &&
    hv.title === 'Setting up a new client' && hv.chapters.length === 3 && /^0:00 /.test(hv.chaptersText) && !!hv.summary && hv.durationSeconds > 30 && hv.fileName === 'export.mp4' && noFillers(hv.transcript),
    `event=${hook?.json?.event} · ${Object.keys(hv).length} fields · signature valid`)
  note('Write-up', 'written once, automatically, as part of the export', model.state.calls.length === 1, `${model.state.calls.length} request`)

  /* ----------------------------------------------- watching it, as a viewer would */
  if (!browser) {
    note('Share page', 'a browser to watch the page in', false, 'Google Chrome is not installed')
  } else {
    let page = await browser.open(shared.url)
    await sleep(2500)
    const seen = await page.evaluate(String(async () => {
      const v = document.querySelector('video')
      for (let i = 0; i < 40 && !(v && v.readyState >= 1); i++) await new Promise(r => setTimeout(r, 250))
      return {
        title: document.querySelector('h1')?.textContent, docTitle: document.title, duration: v?.duration,
        chapters: [...document.querySelectorAll('.chapters button')].map(b => b.textContent), steps: document.querySelectorAll('.steps li').length,
        cues: document.querySelectorAll('.transcript span').length, poster: !!v?.poster, tracks: v?.textTracks.length, summary: !!document.querySelector('.summary'),
        accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(), brand: document.querySelector('header.top')?.textContent || ''
      }
    }))
    note('Share page', 'opens in a browser with the video, title, summary, chapters, steps, transcript and captions',
      seen.title === 'Setting up a new client' && seen.docTitle === seen.title && seen.duration > 30 && seen.chapters.length === 3 && /0:00Getting started/.test(seen.chapters[0]) &&
      seen.steps >= 3 && seen.cues > 10 && seen.poster && seen.tracks === 1 && seen.summary && /^#[0-9a-f]{6}$/i.test(seen.accent),
      `${seen.chapters.length} chapters · ${seen.steps} steps · ${seen.cues} transcript lines · brand “${seen.brand.trim()}” ${seen.accent}`)

    const played = await page.evaluate(String(async () => {
      const v = document.querySelector('video'); const w = ms => new Promise(r => setTimeout(r, ms))
      v.muted = true
      await v.play(); await w(6000); v.pause(); await w(700)
      const first = v.currentTime
      // Jump to the last chapter: skipping ahead must not count as watching.
      const last = [...document.querySelectorAll('.chapters button')].pop()
      last.click(); await w(2500); v.pause(); await w(700)
      const lit = last.classList.contains('on')
      const jumped = v.currentTime
      const target = Number(last.dataset.t)
      // A step's "Watch from" link seeks too.
      const step = document.querySelectorAll('.steps .jump')[1]; step.click(); await w(1500); v.pause(); await w(700)
      return { first, jumped, target, lit, stepAt: Number(step.dataset.t), afterStep: v.currentTime, cueLit: !!document.querySelector('.transcript span.on') }
    }))
    await page.close()
    await sleep(900)
    const view = JSON.parse(sb.sql(`select row_to_json(v) from public.video_views v where video = '${shared.id}'`) || 'null')
    const realPlay = played.first + (played.jumped - played.target) + (played.afterStep - played.stepAt)
    note('Share page', 'chapters and steps jump to their moment, and the current chapter and line light up',
      played.first > 5 && played.jumped >= played.target && played.jumped < played.target + 4 && played.lit && played.afterStep >= played.stepAt && played.afterStep < played.stepAt + 3 && played.cueLit,
      `played to ${played.first.toFixed(1)}s · chapter → ${played.jumped.toFixed(1)}s · step → ${played.afterStep.toFixed(1)}s`)
    note('Metrics', 'one view recorded, counting only time actually played (skipping ahead is not watching)',
      !!view && Math.abs(view.seconds - realPlay) < 1.6 && view.seconds < played.jumped && Math.abs(view.duration - seen.duration) < 1,
      `recorded ${view?.seconds}s watched of ${view?.duration}s · actually played ≈ ${realPlay.toFixed(1)}s`)

    // The embed: paste the code the app gives into a page, and watch from inside it.
    page = await browser.open(`${shared.url}&embed=1`)
    await sleep(2000)
    const emb = await page.evaluate(String(async () => {
      const v = document.querySelector('video'); const w = ms => new Promise(r => setTimeout(r, ms))
      v.muted = true; await v.play(); await w(3000); v.pause(); await w(600)
      const r = v.getBoundingClientRect()
      return { embed: document.body.classList.contains('embed'), below: getComputedStyle(document.querySelector('.below')).display, fills: Math.abs(r.width - innerWidth) < 2 && Math.abs(r.height - innerHeight) < 2, t: v.currentTime }
    }))
    await page.close()
    page = await browser.open('about:blank')
    const frame = await page.evaluate(String(async (code) => {
      document.body.style.margin = '0'
      document.body.innerHTML = `<div style="width:800px">${code}</div>`
      const f = document.querySelector('iframe')
      await new Promise(r => { f.addEventListener('load', r); setTimeout(r, 6000) })
      const r = f.getBoundingClientRect()
      return { src: f.src, w: Math.round(r.width), h: Math.round(r.height), allow: f.getAttribute('allow'), full: f.hasAttribute('allowfullscreen') }
    }), shared.embed)
    await page.close()
    note('Embed', 'the embed code shows only the video, filling its frame, at the video’s shape',
      emb.embed && emb.below === 'none' && emb.fills && emb.t > 2 && /embed=1$/.test(frame.src) && frame.w === 800 && Math.abs(frame.h - 450) <= 2 && frame.full && /fullscreen/.test(frame.allow),
      `embedded frame ${frame.w}×${frame.h} · page chrome hidden · played ${emb.t.toFixed(1)}s inside it`)

    await sleep(900)
    await check('Metrics', 'the app shows the numbers: views, average watch time, percent watched', String(async () => {
      const { w, click, txt, waitFor } = window.__t
      click(document.querySelector('[data-act=share-refresh]')); await w(600)
      await waitFor(() => !/Refreshing/.test(txt(document.querySelector('[data-act=share-refresh]'))))
      const cells = [...document.querySelectorAll('[data-act=share-stats] > div')].map(d => txt(d))
      const views = Number(document.querySelector('[data-act=share-stats] b')?.textContent)
      const s = await window.knight.share.stats((await window.knight.projects.load('prj_spoken000000')).share.id)
      return { ok: views === 3 && s.views === 3 && s.avgSeconds > 2 && s.avgSeconds < 12 && s.avgPercent > 3 && s.avgPercent < 40 && cells.length === 3 && /average watch time/.test(cells[1]), detail: cells.join(' · ') }
    }))

    for (const [name, url, pattern] of [
      ['a link to a video that does not exist says so plainly', shared.url.replace(/v=[\w-]+/, 'v=doesnotexist1'), /no longer shared/],
      ['a broken link says so plainly', `${viewer.base}/?p=abc`, /link is incomplete/]
    ]) {
      page = await browser.open(url)
      await sleep(1800)
      const text = await page.evaluate(String(async () => document.querySelector('.state')?.textContent || ''))
      await page.close()
      note('Share page', name, pattern.test(text), text.slice(0, 90))
    }
  }

  /* --------------------------------------------------------------- written SOP */
  await check('Written SOP', 'builds the document, with a screenshot for every step', String(async () => {
    const { w, click, txt, waitFor } = window.__t
    click(document.querySelector('[data-act=sop]')); await w(500)
    await waitFor(() => document.querySelector('[data-act=sop-done], [data-act=sop-error]'), 90000)
    const done = txt(document.querySelector('[data-act=sop-done]')) || txt(document.querySelector('[data-act=sop-error]'))
    return { ok: /✓ \d+ steps, \d+ with a screenshot/.test(done) && !!document.querySelector('[data-act=sop-open]'), detail: done }
  }))
  {
    const html = path.join(out, 'Setting up a new client - SOP.html')
    const pdf = path.join(out, 'Setting up a new client - SOP.pdf')
    const text = fs.existsSync(html) ? fs.readFileSync(html, 'utf8') : ''
    const imgs = [...text.matchAll(/<img src="data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"/g)].map(m => m[1])
    const steps = (text.match(/<section class="step">/g) || []).length
    const pdfBytes = fs.existsSync(pdf) ? fs.readFileSync(pdf) : Buffer.alloc(0)
    const pages = (pdfBytes.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
    note('Written SOP', 'the files: a web page and a PDF, numbered steps, a different picture per step, a link back to the video',
      steps >= 3 && imgs.length === steps && new Set(imgs.map(i => i.slice(2000, 2400))).size === steps && /<h1>Setting up a new client<\/h1>/.test(text) && text.includes(shared.url.replace(/&/g, '&amp;')) &&
      pdfBytes.subarray(0, 5).toString() === '%PDF-' && pdfBytes.length > 30000 && pages >= 1,
      `${steps} steps · ${imgs.length} screenshots (all different) · PDF ${Math.round(pdfBytes.length / 1024)} KB, ${pages} page${pages === 1 ? '' : 's'}`)
    fs.copyFileSync(pdf, path.join(root, '.tmp', 'sweep-sop.pdf')); fs.copyFileSync(html, path.join(root, '.tmp', 'sweep-sop.html'))
  }

  /* ------------------------------------------------- updating and taking down */
  await check('Share', '“Update page” keeps the same link and carries the new title', String(async (pid) => {
    const { w, tool, click, setValue, txt, waitFor, projectOf } = window.__t
    const before = (await projectOf(pid)).share
    await tool('Setup'); setValue(document.querySelector('.panel input.input'), 'Setting up a client (v2)'); await w(700)
    await tool('Export')
    click(document.querySelector('[data-act=share-republish]')); await w(600)
    await waitFor(() => /^Update page$/.test(txt(document.querySelector('[data-act=share-republish]'))), 60000)
    const after = (await projectOf(pid)).share
    return { ok: after.id === before.id && after.url === before.url && after.videoKey !== before.videoKey && !document.querySelector('[data-act=share-error]'), detail: after.url.slice(-40) }
  }), SP)
  {
    const meta = await getMeta(shared.id)
    const files = sb.files().filter(f => f.includes(`share/${shared.id}/`))
    note('Share', 'the old copy of the video is removed from storage; nothing piles up', meta?.title === 'Setting up a client (v2)' && files.length === 3, `${files.length} files · title “${meta?.title}”`)
  }

  sb.setFileLimit(Math.round(exportSize * 0.6))
  await check('Share', 'a video too large for the storage plan is shared as a smaller copy instead of failing', String(async (pid) => {
    const { w, click, txt, waitFor, projectOf } = window.__t
    click(document.querySelector('[data-act=share-republish]')); await w(600)
    await waitFor(() => /^Update page$/.test(txt(document.querySelector('[data-act=share-republish]'))), 120000)
    const s = (await projectOf(pid)).share
    return { ok: s.reduced === true && /smaller copy/.test(txt(document.querySelector('[data-tour=share]'))) && !document.querySelector('[data-act=share-error]'), detail: txt(document.querySelector('[data-act=share-reduced]')) }
  }), SP)
  {
    const meta = await getMeta(shared.id)
    const bytes = await fetch(meta.video).then(r => r.arrayBuffer()).then(b => b.byteLength)
    let plays = null
    if (browser) {
      const page = await browser.open(shared.url)
      await sleep(2000)
      plays = await page.evaluate(String(async () => { const v = document.querySelector('video'); v.muted = true; await v.play(); await new Promise(r => setTimeout(r, 2000)); v.pause(); return { t: v.currentTime, h: v.videoHeight } }))
      await page.close()
    }
    note('Share', 'the smaller copy fits the limit and plays', bytes < exportSize * 0.6 && bytes > 20000 && (!browser || (plays.t > 1 && plays.h === 720)), `${(bytes / 1e6).toFixed(2)} MB (limit ${(exportSize * 0.6 / 1e6).toFixed(2)} MB) · ${plays ? `${plays.h}p, played ${plays.t.toFixed(1)}s` : ''}`)
  }
  sb.setFileLimit(8000)
  await check('Share', 'when even the smaller copy will not fit, it says why and the existing page is left working', String(async (pid) => {
    const { w, click, txt, waitFor, projectOf } = window.__t
    const before = (await projectOf(pid)).share
    click(document.querySelector('[data-act=share-republish]')); await w(600)
    await waitFor(() => document.querySelector('[data-act=share-error]'), 120000)
    const after = (await projectOf(pid)).share
    return { ok: /Even a smaller copy/.test(txt(document.querySelector('[data-act=share-error]'))) && after.videoKey === before.videoKey, detail: txt(document.querySelector('[data-act=share-error]')).slice(0, 110) }
  }), SP)
  note('Share', '…the page from before still loads', !!(await getMeta(shared.id))?.video && (await fetch((await getMeta(shared.id)).video, { method: 'HEAD' })).ok)
  sb.setFileLimit(50 * 1024 * 1024)

  await check('Share', '“Take down” removes the page; the link is offered again', String(async (pid) => {
    const { w, click, txt, waitFor, projectOf, toggle } = window.__t
    click(document.querySelector('[data-act=share-remove]')); await w(900)
    await waitFor(() => document.querySelector('[data-act=share-now]'))
    const p = await projectOf(pid)
    const off = toggle('Make a share page after export'); await w(500)
    const p2 = await projectOf(pid)
    toggle('Make a share page after export'); await w(400)
    return { ok: !p.share && !!document.querySelector('[data-act=share-now]') && !document.querySelector('[data-act=share-link]') && off.after === false && p2.sharePage === false }
  }), SP)
  {
    const gone = sb.files().filter(f => f.includes(`share/${shared.id}/`))
    const kept = Number(sb.sql(`select count(*) from public.video_views where video = '${shared.id}'`).trim())
    let text = ''
    if (browser) { const page = await browser.open(shared.url); await sleep(1800); text = await page.evaluate(String(async () => document.querySelector('.state')?.textContent || '')); await page.close() }
    note('Share', 'after taking down: files gone, the link says so, the view history is kept', gone.length === 0 && kept >= 3 && (!browser || /no longer shared/.test(text)), `${gone.length} files left · ${kept} views kept · “${text.slice(0, 40)}”`)
  }
  await check('Share', '“Share the last export now” makes a fresh page without exporting again', String(async (pid) => {
    const { w, click, waitFor, projectOf, txt } = window.__t
    click(document.querySelector('[data-act=share-now]')); await w(600)
    await waitFor(() => document.querySelector('[data-act=share-link]'), 60000)
    const s = (await projectOf(pid)).share
    await w(800)
    return { ok: !!s?.url && /^0$/.test(document.querySelector('[data-act=share-stats] b')?.textContent || '') , detail: txt(document.querySelector('[data-act=share-stats]')) }
  }), SP)
}

/* ---------------------------------------------------------------------- updates */
await check('Updates', 'a copy built without an update address says so, and shows its version', String(async () => {
  const { txt, settingsTab, closeModal, find, click, w } = window.__t
  click(find('.tools .tool', 'Settings')); await w(500)
  await settingsTab('Updates')
  const card = txt(document.querySelector('[data-conn="updates"]'))
  const st = await window.knight.updates.status()
  await closeModal()
  return { ok: /not switched on in this copy/.test(card) && new RegExp(`Version ${st.current.replace(/\./g, '\\.')}`).test(card) && st.enabled === false, detail: `version ${st.current}` }
}))

await run(String(async (pid) => { await window.knight.projects.delete(pid); return true }), SP)
if (browser) await browser.close()
if (sb) await sb.close()
model.close(); receiver.close(); viewer.close()

