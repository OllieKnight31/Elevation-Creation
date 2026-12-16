/* ====================================================== sharing with people */
// Drive-style sharing through the sharing service: sign in, share by email, the viewer's
// side in a real browser, completion tracking, and the admin and member views.
if (!cloud) {
  note('Sharing', 'local database available for the sharing checks', false, 'brew install postgresql@17 postgrest')
} else {
  const cloudFiles = () => cloud.files().filter(f => f.startsWith('videos/') && !f.includes('/brand/'))
  const pressAndWait = (sel, ms = 600) => run(String(async ({ sel, ms }) => { window.__t.click(document.querySelector(sel)); await window.__t.w(ms); return true }), { sel, ms })

  await check('Account', 'an address that is not an email is refused; a code is sent to a real one', String(async () => {
    const { w, click, setValue, txt, settingsTab, waitFor, find } = window.__t
    if (!document.querySelector('.modal')) { click(find('.tools .tool', 'Settings')); await w(500) }
    await settingsTab('Account')
    const card = () => document.querySelector('[data-conn="account"]')
    setValue(card().querySelector('[data-field=email]'), 'not-an-email'); await w(100)
    click(card().querySelector('[data-act=account-send]'))
    await waitFor(() => card().querySelector('[data-act=account-msg]'))
    const err = txt(card().querySelector('[data-act=account-msg]'))
    setValue(card().querySelector('[data-field=email]'), 'Ollie@SweepCo.com'); await w(100)
    click(card().querySelector('[data-act=account-send]'))
    await waitFor(() => card().querySelector('[data-field=code]'))
    return { ok: /does not look like an email/.test(err) && /ollie@sweepco\.com/.test(txt(card())), detail: err }
  }))
  await check('Account', 'a wrong code is refused; the right one signs in and makes you admin of a new workspace', String(async (code) => {
    const { w, click, setValue, txt, waitFor } = window.__t
    const card = () => document.querySelector('[data-conn="account"]')
    setValue(card().querySelector('[data-field=code]'), '000000'); await w(100)
    click(card().querySelector('[data-act=account-verify]'))
    await waitFor(() => card().querySelector('[data-act=account-msg]'))
    const err = txt(card().querySelector('[data-act=account-msg]'))
    setValue(card().querySelector('[data-field=code]'), code); await w(100)
    click(card().querySelector('[data-act=account-verify]'))
    await waitFor(() => card().querySelector('[data-conn-state]'))
    const st = await window.knight.cloud.status()
    return { ok: /not right/.test(err) && st.signedIn && st.role === 'admin' && st.email === 'ollie@sweepco.com' && /Admin of Sweepco videos/.test(txt(card().querySelector('[data-conn-state]'))), detail: txt(card().querySelector('[data-conn-state]')) }
  }), cloud.codeFor('ollie@sweepco.com'))
  await check('Account', 'the workspace can be renamed; the sign-in is kept in the private store, not in settings', String(async () => {
    const { w, click, setValue, txt, waitFor, closeModal } = window.__t
    const card = () => document.querySelector('[data-conn="account"]')
    setValue(card().querySelector('[data-field=workspace]'), 'Sweep Co'); await w(100)
    click(card().querySelector('[data-act=account-rename]'))
    await waitFor(() => /Sweep Co$/.test(txt(card().querySelector('[data-conn-state]'))))
    const p = await window.knight.prefs.read()
    await closeModal()
    return { ok: p.cloud.workspace === 'Sweep Co' && !JSON.stringify(p).includes('eyJ'), detail: txt(document.querySelector('[data-tour=cloud-share]'))?.slice(0, 60) }
  }))

  await check('Sharing', '“Share…” uploads the last export and opens the Share box', String(async (pid) => {
    const { w, tool, click, txt, waitFor, projectOf } = window.__t
    await tool('Export')
    click(document.querySelector('[data-act=cloud-share]'))
    await waitFor(() => document.querySelector('[data-act=share-dialog] [data-act=cloud-link]'), 90000)
    const p = await projectOf(pid)
    const link = txt(document.querySelector('[data-act=cloud-link]'))
    return { ok: !!p.cloud?.id && link === p.cloud.url && /\/watch\?v=/.test(link) && /Only people you have added/.test(txt(document.querySelector('[data-act=share-access]'))) && !document.querySelector('[data-act=cloud-embed]'), detail: link.slice(-28) }
  }), SP)
  const cv = await run(String(async (pid) => (await window.__t.projectOf(pid)).cloud), SP)
  note('Sharing', 'the video and its poster are stored under a long random path in your workspace', cloudFiles().length === 2 && cloudFiles().every(f => f.split('/')[2].length >= 20), cloudFiles()[0]?.slice(0, 70))

  await check('Sharing', 'a bad address is refused; two people are added as required viewers', String(async () => {
    const { w, click, setValue, txt, waitFor, toggle } = window.__t
    const d = () => document.querySelector('[data-act=share-dialog]')
    setValue(d().querySelector('[data-field=share-emails]'), 'nonsense'); await w(100)
    click(d().querySelector('[data-act=share-add]'))
    await waitFor(() => d().querySelector('[data-act=share-msg]'))
    const err = txt(d().querySelector('[data-act=share-msg]'))
    setValue(d().querySelector('[data-field=share-emails]'), 'Client@Acme.com, hire@acme.com'); await w(100)
    toggle('Required viewing', d()); await w(150)
    click(d().querySelector('[data-act=share-add]'))
    await waitFor(() => d().querySelectorAll('[data-act=share-people] .sh-row').length === 2)
    const rows = [...d().querySelectorAll('[data-act=share-people] .sh-row')].map(txt)
    return { ok: /at least one email/.test(err) && rows.every(r => /Required/.test(r) && /Not opened yet/.test(r)) && /0 of 2 required viewers finished/.test(txt(d())) && !!d().querySelector('[data-act=cloud-mail]'), detail: rows.join(' | ').slice(0, 140) }
  }))

  /* ---------------------------------------------------- the viewer's side */
  const link = cv.url
  const webSignIn = async (page, email) => {
    await page.evaluate(String(async (email) => { const e = document.querySelector('#e'); e.value = email; document.querySelector('#g').requestSubmit(); for (let i = 0; i < 40 && !document.querySelector('#c'); i++) await new Promise(r => setTimeout(r, 150)); return true }), email)
    await page.evaluate(String(async (code) => { document.querySelector('#c').value = code; document.querySelector('#g').requestSubmit(); return true }), cloud.codeFor(email))
    await sleep(2200)
  }
  const pageText = page => page.evaluate(String(async () => document.querySelector('#app').innerText.replace(/\s+/g, ' ').slice(0, 400)))
  if (browser) {
    let page = await browser.open(link)
    await sleep(2000)
    const gate = await pageText(page)
    note('Viewer', 'an invited-only link asks a visitor to sign in and reveals nothing about the video', /Sign in to watch/.test(gate) && !/Setting up/.test(gate) && !(await page.evaluate(String(async () => !!document.querySelector('video')))), gate.slice(0, 70))
    await webSignIn(page, 'stranger@else.com')
    const denied = await pageText(page)
    note('Viewer', 'someone it was not shared with is told so, and still sees nothing', /do not have access/.test(denied) && /stranger@else\.com/.test(denied) && !/Setting up/.test(denied), denied.slice(0, 90))
    await page.evaluate(String(async () => { document.querySelector('#other').click(); await new Promise(r => setTimeout(r, 1500)); return true }))
    await webSignIn(page, 'client@acme.com')
    const seen = await page.evaluate(String(async () => {
      const v = document.querySelector('video')
      for (let i = 0; i < 40 && !(v && v.readyState >= 1); i++) await new Promise(r => setTimeout(r, 250))
      return { title: document.querySelector('h1')?.textContent, status: document.querySelector('#status')?.innerText, bar: document.querySelector('.bar')?.innerText, chapters: document.querySelectorAll('.chapters button').length, steps: document.querySelectorAll('.steps li').length, dur: v?.duration }
    }))
    note('Viewer', 'an invited person signs in with an emailed code and gets the video, marked as required viewing',
      /Setting up/.test(seen.title) && /Required viewing/.test(seen.status) && /client@acme\.com/.test(seen.bar) && /Sweep/.test(seen.bar) && seen.chapters === 3 && seen.steps >= 3 && seen.dur > 30, `${seen.title} · ${seen.status?.replace(/\n/g, ' ')}`)

    const part = await page.evaluate(String(async () => {
      const v = document.querySelector('video'); const w = ms => new Promise(r => setTimeout(r, ms))
      v.muted = true; await v.play(); await w(6000); v.pause(); await w(1500)
      return { t: v.currentTime, status: document.querySelector('#status').innerText }
    }))
    await page.shot(path.join(root, '.tmp', 'shot-watch-required.png'))
    const pct1 = Number(cloud.sql(`select public.ks_percent(coverage) from public.progress where video_id = '${cv.id}' and email = 'client@acme.com'`).trim())
    note('Viewer', 'watching part of it is recorded against their name, and the page shows their progress', part.t > 4 && pct1 >= 10 && pct1 <= 35 && new RegExp(`${pct1}% watched so far`).test(part.status), `played ${part.t.toFixed(1)}s → ${pct1}% · “${part.status.replace(/\n/g, ' ')}”`)

    // Skipping to the end must not finish it.
    const skip = await page.evaluate(String(async () => {
      const v = document.querySelector('video'); const w = ms => new Promise(r => setTimeout(r, ms))
      v.currentTime = v.duration - 3; await v.play(); await w(4500); await w(1500)
      return document.querySelector('#status').innerText
    }))
    const pct2 = Number(cloud.sql(`select public.ks_percent(coverage) from public.progress where video_id = '${cv.id}' and email = 'client@acme.com'`).trim())
    note('Completion', 'skipping to the end does not count as finishing', pct2 < 60 && !/Completed/.test(skip), `${pct2}% after jumping to the last 3 seconds`)
    await page.close()

    // Come back later and watch the rest (sped up): progress adds up across visits.
    page = await browser.open(link)
    await sleep(2500)
    const fin = await page.evaluate(String(async () => {
      const v = document.querySelector('video'); const w = ms => new Promise(r => setTimeout(r, ms))
      const before = document.querySelector('#status').innerText
      v.muted = true; v.currentTime = 0; v.playbackRate = 4; await v.play()
      for (let i = 0; i < 80 && !v.ended; i++) await w(250)
      await w(2000)
      return { before, after: document.querySelector('#status').innerText, signedInStill: !!document.querySelector('.bar .who') }
    }))
    await page.close()
    const done = cloud.sql(`select public.ks_percent(coverage) || '|' || (completed_at is not null) from public.progress where video_id = '${cv.id}' and email = 'client@acme.com'`).trim()
    note('Completion', 'coming back and watching the rest completes it; they stayed signed in between visits', /% watched so far/.test(fin.before) && /Completed/.test(fin.after) && fin.signedInStill && /^(9\d|100)\|true$/.test(done), `“${fin.before.replace(/\n/g, ' ')}” → “${fin.after.replace(/\n/g, ' ')}” · stored ${done}`)

    page = await browser.open(`${viewer.base}/shared`)
    await sleep(2200)
    const mine = await page.evaluate(String(async () => ({ tiles: document.querySelectorAll('.tile').length, text: document.querySelector('#app').innerText.replace(/\s+/g, ' ').slice(0, 200), href: document.querySelector('.tile')?.getAttribute('href') })))
    await page.shot(path.join(root, '.tmp', 'shot-shared-with-me.png'))
    note('Viewer', '“Shared with me” lists their videos with progress, and links to each', mine.tiles === 1 && /Completed/.test(mine.text) && /client@acme\.com/.test(mine.text) && /^watch\?v=/.test(mine.href), mine.text.slice(0, 110))
    await page.evaluate(String(async () => { document.querySelector('#out').click(); await new Promise(r => setTimeout(r, 800)); return true }))
    await webSignIn(page, 'hire@acme.com')
    const todo = await pageText(page)
    note('Viewer', 'a person who has not watched their required video sees it under “To watch”', /To watch · 1 required/.test(todo) && /Required/.test(todo) && !/Completed/.test(todo), todo.slice(0, 110))
    await page.evaluate(String(async () => { document.querySelector('#out').click(); await new Promise(r => setTimeout(r, 600)); return true }))
    const out = await pageText(page)
    await page.close()
    note('Viewer', 'signing out returns to the sign-in page', /Sign in with your email address/.test(out))
  }

  await check('Sharing', 'the Share box shows who watched, how much, and who has finished the required viewing', String(async () => {
    const { w, click, txt, waitFor } = window.__t
    const d = () => document.querySelector('[data-act=share-dialog]')
    click(d().querySelector('[data-act=share-reload]')); await w(1200)
    const row = e => txt(d().querySelector(`.sh-row[data-email="${e}"]`))
    const totals = [...d().querySelectorAll('[data-act=share-totals] b')].map(b => b.textContent)
    return { ok: /Completed/.test(row('client@acme.com')) && /Not opened yet/.test(row('hire@acme.com')) && /1 of 2 required viewers finished/.test(txt(d())) && Number(totals[0]) >= 2, detail: `${row('client@acme.com').slice(0, 60)} · views ${totals.join(' / ')}` }
  }))

  await check('Sharing', '“Anyone with the link” turns on the embed code', String(async () => {
    const { w, setValue, txt, waitFor } = window.__t
    const d = () => document.querySelector('[data-act=share-dialog]')
    setValue(d().querySelector('[data-act=share-access]'), 'link')
    await waitFor(() => d().querySelector('[data-act=cloud-embed]'))
    return { ok: !!d().querySelector('[data-act=cloud-embed]') }
  }))
  if (browser) {
    let page = await browser.open(link)
    await sleep(1500)
    await page.evaluate(String(async () => { localStorage.clear(); return true }))
    await page.close()
    page = await browser.open(`${link}&embed=1`)
    await sleep(2200)
    const anon = await page.evaluate(String(async () => {
      const v = document.querySelector('video'); const w = ms => new Promise(r => setTimeout(r, ms))
      if (!v) return { gate: document.querySelector('#app').innerText.slice(0, 60) }
      v.muted = true; await v.play(); await w(2500); v.pause(); await w(900)
      const r = v.getBoundingClientRect()
      return { t: v.currentTime, embed: document.body.classList.contains('embed'), fills: Math.abs(r.width - innerWidth) < 2 && Math.abs(r.height - innerHeight) < 2 }
    }))
    await page.close()
    const anonViews = Number(cloud.sql(`select count(*) from public.views where video_id = '${cv.id}' and viewer_email is null`).trim())
    note('Sharing', 'with the link open, anyone can watch (embedded too) without signing in, counted anonymously', anon.t > 1.5 && anon.embed && anon.fills && anonViews === 1, anon.gate || `played ${anon.t?.toFixed(1)}s embedded · ${anonViews} anonymous view`)
  }

  await check('Sharing', 'back to invited-only; removing a person stops them watching', String(async () => {
    const { w, click, setValue, txt, waitFor } = window.__t
    const d = () => document.querySelector('[data-act=share-dialog]')
    setValue(d().querySelector('[data-act=share-access]'), 'invited')
    await waitFor(() => !d().querySelector('[data-act=cloud-embed]'))
    click(d().querySelector('.sh-row[data-email="hire@acme.com"] [data-act=share-remove-person]'))
    await waitFor(() => d().querySelectorAll('[data-act=share-people] .sh-row').length === 1)
    return { ok: /1 of 1 required viewers finished/.test(txt(d())) }
  }))
  if (browser) {
    const page = await browser.open(link)
    await sleep(1500)
    const gate = await pageText(page)
    await webSignIn(page, 'hire@acme.com')
    const denied = await pageText(page)
    await page.evaluate(String(async () => { localStorage.clear(); return true }))
    await page.close()
    note('Viewer', 'after the link is closed again and a person removed, they are refused', /Sign in to watch/.test(gate) && /do not have access/.test(denied), denied.slice(0, 70))
  }

  /* -------------------------------------------------------------- folders */
  await check('Sharing', 'a video in a folder can be shared as “everything in the folder”', String(async (pid) => {
    const { w, click, setValue, txt, waitFor, find } = window.__t
    click(document.querySelector('[data-act=share-close]')); await w(400)
    const lib = await window.knight.library.createFolder('Onboarding')
    const folder = (lib.folders || []).find(f => f.name === 'Onboarding') || lib
    await window.knight.library.moveProject(pid, folder.id)
    click(document.querySelector('[data-act=cloud-update]')); await w(800)
    await waitFor(() => { const b = document.querySelector('[data-act=cloud-update]'); return b && !b.disabled }, 90000)
    click(document.querySelector('[data-act=cloud-share]'))
    await waitFor(() => document.querySelector('[data-act=share-scope]'), 20000)
    const d = () => document.querySelector('[data-act=share-dialog]')
    click(find('[data-act=share-scope] button', /Everything in/, d())); await w(150)
    setValue(d().querySelector('[data-field=share-emails]'), 'team@acme.com'); await w(100)
    click(d().querySelector('[data-act=share-add]'))
    await waitFor(() => d().querySelector('.sh-row[data-email="team@acme.com"]'))
    const row = txt(d().querySelector('.sh-row[data-email="team@acme.com"]'))
    click(document.querySelector('[data-act=share-close]')); await w(400)
    return { ok: /Through the folder “Onboarding”/.test(row), detail: row.slice(0, 80) }
  }), SP)
  note('Sharing', 'updating keeps the same link and replaces the stored file rather than piling up',
    (await run(String(async (pid) => (await window.__t.projectOf(pid)).cloud.id), SP)) === cv.id && cloudFiles().length === 2, `${cloudFiles().length} files`)

  await check('Export', 'exporting again puts the new version behind the same link, and says so', String(async (pid) => {
    const { w, find, click, txt, projectOf } = window.__t
    const before = (await projectOf(pid)).cloud
    click(find('.panel .btn', 'Export MP4'))
    let lines = []
    for (let i = 0; i < 600; i++) {
      await w(1000)
      lines = [...document.querySelectorAll('.panel .val')].map(v => v.textContent)
      if (lines.some(l => /Failed/.test(l)) || (lines.some(l => /^Exported/.test(l)) && lines.some(l => /Webhook/.test(l)))) break
    }
    const after = (await projectOf(pid)).cloud
    return { ok: lines.some(l => /✓ Ready to share/.test(l)) && after.id === before.id && after.url === before.url && after.updatedAt !== before.updatedAt, detail: lines.filter(l => /✓/.test(l)).join(' · ').slice(0, 200) }
  }), SP)
  {
    const hook = receiver.state.got.at(-1)?.json?.video || {}
    note('Export', 'the webhook and the databases now carry the sharing link', hook.shareLink === cv.url && /watch\?v=/.test(hook.embedCode), hook.shareLink?.slice(-26))
  }

  /* ------------------------------------------------ admin view and user view */
  await check('Admin view', 'Sharing screen: every video with its numbers; People with required progress and details', String(async () => {
    const { w, find, click, txt, waitFor } = window.__t
    click(find('.topbar .btn', '← Library')); await w(900)
    click(document.querySelector('[data-act=open-sharing]'))
    await waitFor(() => document.querySelector('[data-act=sharing-videos] .sh-row'), 20000)
    const role = txt(document.querySelector('[data-act=sharing-role]'))
    const tabs = [...document.querySelectorAll('[data-sharing-tab]')].map(txt)
    const video = txt(document.querySelector('[data-act=sharing-videos] .sh-row'))
    click(document.querySelector('[data-sharing-tab=people]'))
    await waitFor(() => document.querySelector('[data-act=sharing-people] .sh-row'))
    const client = () => document.querySelector('[data-act=sharing-people] .sh-row[data-email="client@acme.com"]')
    const line = txt(client())
    click(client().querySelector('[data-act=people-expand]')); await w(300)
    const detail = txt(document.querySelector('[data-act=people-detail]'))
    return {
      ok: /Admin view/.test(role) && /Sweep Co/.test(role) && tabs.join() === 'Videos,People,Team' && /Setting up/.test(video) && /1\/1 finished/.test(video) && /Onboarding/.test(video) &&
        /1\/1 required finished/.test(line) && /Completed/.test(detail) && !!document.querySelector('.sh-row[data-email="team@acme.com"]'),
      detail: `${role} · ${video.slice(0, 80)} · ${line.slice(0, 60)}`
    }
  }))
  { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(root, '.tmp', 'shot-sharing-admin.png'), Buffer.from(r.result.data, 'base64')) }

  await check('Admin view', '“Remove access” takes a person off everything at once', String(async () => {
    const { w, click, waitFor } = window.__t
    click(document.querySelector('.sh-row[data-email="team@acme.com"] [data-act=people-remove]'))
    await waitFor(() => !document.querySelector('.sh-row[data-email="team@acme.com"]'))
    return { ok: !!document.querySelector('.sh-row[data-email="client@acme.com"]') }
  }))
  note('Admin view', '…including what they had through a folder', cloud.sql("select count(*) from public.folder_grants where email = 'team@acme.com'").trim() === '0')

  await check('Admin view', 'Team: add a member, change a role, and the last admin cannot be removed', String(async () => {
    const { w, click, setValue, txt, waitFor } = window.__t
    click(document.querySelector('[data-sharing-tab=team]')); await w(400)
    setValue(document.querySelector('[data-field=team-email]'), 'Josh@SweepCo.com'); await w(100)
    click(document.querySelector('[data-act=team-add]'))
    await waitFor(() => document.querySelector('[data-act=sharing-team] .sh-row[data-email="josh@sweepco.com"]'))
    const invited = txt(document.querySelector('.sh-row[data-email="josh@sweepco.com"]'))
    setValue(document.querySelector('.sh-row[data-email="ollie@sweepco.com"] [data-act=team-role]'), 'member')
    await waitFor(() => document.querySelector('[data-act=sharing-msg]'))
    const refused = txt(document.querySelector('[data-act=sharing-msg]'))
    const self = document.querySelector('.sh-row[data-email="ollie@sweepco.com"] [data-act=team-remove]').disabled
    return { ok: /has not signed in yet/.test(invited) && /at least one admin/.test(refused) && self, detail: `${invited.slice(0, 60)} · ${refused}` }
  }))
  { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(root, '.tmp', 'shot-sharing-team.png'), Buffer.from(r.result.data, 'base64')) }

  // The other side: a team member signs in on their copy of the app.
  cloud.setAccessTtl(2)       // their sign-in also has to renew itself quietly
  await check('User view', 'sign out; a team member signs in and joins the workspace as a member', String(async () => {
    const { w, click, setValue, txt, waitFor, settingsTab } = window.__t
    click(document.querySelector('[data-act=sharing-screen] .modal-close')); await w(400)
    await settingsTab('Account')
    const card = () => document.querySelector('[data-conn="account"]')
    click(card().querySelector('[data-act=account-signout]'))
    await waitFor(() => card().querySelector('[data-field=email]'))
    const out = (await window.knight.cloud.status()).signedIn === false
    setValue(card().querySelector('[data-field=email]'), 'josh@sweepco.com'); await w(100)
    click(card().querySelector('[data-act=account-send]'))
    await waitFor(() => card().querySelector('[data-field=code]'))
    return { ok: out }
  }))
  await check('User view', '…and sees “Your view”: only their own videos, no People or Team', String(async (code) => {
    const { w, click, setValue, txt, waitFor, closeModal } = window.__t
    const card = () => document.querySelector('[data-conn="account"]')
    setValue(card().querySelector('[data-field=code]'), code); await w(100)
    click(card().querySelector('[data-act=account-verify]'))
    await waitFor(() => card().querySelector('[data-conn-state]'))
    const state = txt(card().querySelector('[data-conn-state]'))
    await closeModal()
    await w(3200)             // long enough for the sign-in to run out
    click(document.querySelector('[data-act=open-sharing]'))
    await waitFor(() => document.querySelector('[data-act=sharing-role]'), 20000)
    await w(800)
    const role = txt(document.querySelector('[data-act=sharing-role]'))
    const tabs = [...document.querySelectorAll('[data-sharing-tab]')].map(txt)
    const empty = txt(document.querySelector('[data-act=sharing-empty]'))
    const rows = document.querySelectorAll('[data-act=sharing-videos] .sh-row').length
    let blocked = 0
    for (const fn of ['people', 'team']) { try { await window.knight.cloud[fn]() } catch { blocked++ } }
    return { ok: /Member of Sweep Co/.test(state) && /Your view/.test(role) && tabs.join() === 'My videos' && rows === 0 && /Nothing here yet/.test(empty) && blocked === 2 && !document.querySelector('[data-act=sharing-msg]'), detail: `${state} · ${role} · tabs: ${tabs.join()}` }
  }), await (async () => { for (let i = 0; i < 40 && !cloud.codeFor('josh@sweepco.com'); i++) await sleep(150); return cloud.codeFor('josh@sweepco.com') })())
  { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(root, '.tmp', 'shot-sharing-member.png'), Buffer.from(r.result.data, 'base64')) }
  cloud.setAccessTtl(3600)

  await check('Admin view', 'sign back in as the admin; “Take down” removes the video for everyone', String(async () => {
    const { w, click, setValue, waitFor, settingsTab } = window.__t
    click(document.querySelector('[data-act=sharing-screen] .modal-close')); await w(400)
    await settingsTab('Account')
    const card = () => document.querySelector('[data-conn="account"]')
    click(card().querySelector('[data-act=account-signout]'))
    await waitFor(() => card().querySelector('[data-field=email]'))
    setValue(card().querySelector('[data-field=email]'), 'ollie@sweepco.com'); await w(100)
    click(card().querySelector('[data-act=account-send]'))
    await waitFor(() => card().querySelector('[data-field=code]'))
    return true
  }))
  await check('Admin view', '…the list empties and the member who joined is shown as joined', String(async (code) => {
    const { w, click, setValue, txt, waitFor, closeModal } = window.__t
    const card = () => document.querySelector('[data-conn="account"]')
    setValue(card().querySelector('[data-field=code]'), code); await w(100)
    click(card().querySelector('[data-act=account-verify]'))
    await waitFor(() => card().querySelector('[data-conn-state]'))
    await closeModal()
    click(document.querySelector('[data-act=open-sharing]'))
    await waitFor(() => document.querySelector('[data-act=sharing-videos] .sh-row'), 20000)
    click(document.querySelector('[data-sharing-tab=team]')); await w(500)
    const josh = txt(document.querySelector('.sh-row[data-email="josh@sweepco.com"]'))
    click(document.querySelector('[data-sharing-tab=videos]')); await w(300)
    click(document.querySelector('[data-act=sharing-videos] [data-act=sharing-delete]'))
    await waitFor(() => document.querySelector('[data-act=sharing-empty]'))
    click(document.querySelector('[data-act=sharing-screen] .modal-close')); await w(400)
    return { ok: /0 videos shared/.test(josh) && !/has not signed in/.test(josh), detail: josh.slice(0, 60) }
  }), await (async () => { for (let i = 0; i < 40 && !cloud.codeFor('ollie@sweepco.com'); i++) await sleep(150); return cloud.codeFor('ollie@sweepco.com') })())
  {
    let text = ''
    if (browser) { const page = await browser.open(link); await sleep(1800); text = await pageText(page); await page.close() }
    note('Admin view', 'after taking down: the files are gone from storage and the link says it is no longer shared', cloudFiles().length === 0 && (!browser || /no longer shared/.test(text)), `${cloudFiles().length} files · “${text.slice(0, 40)}”`)
  }
  await check('Account', 'signing out removes the sign-in from this Mac', String(async () => {
    const { w, click, waitFor, settingsTab, closeModal } = window.__t
    await settingsTab('Account')
    click(document.querySelector('[data-conn="account"] [data-act=account-signout]'))
    await waitFor(() => document.querySelector('[data-conn="account"] [data-field=email]'))
    const st = await window.knight.cloud.status(); const p = await window.knight.prefs.read()
    await closeModal()
    return { ok: !st.signedIn && !p.cloud }
  }))
}

