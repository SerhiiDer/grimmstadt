{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), tip = $('#tip');
const B = (de, uk) => `<span class="bd" lang="de">${de}</span>${!uk || uk === de ? '' : `<span class="bu">${uk}</span>`}`;      // німецькою, а під нею українською
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const both = ([de, uk]) => `<span class="dl" lang="de">${esc(de)}</span><span class="ul">${esc(uk)}</span>`;
const PLAN = window.PLAN, L = window.LESSONS;

/* ---------- збереження ---------- */
const KEY = 'grimmstadt-v1';
const clean = o => {           // приймаємо лише відомі поля потрібного типу
  const r = { v: 1, r: Number.isFinite(o?.r) ? o.r : 0, done: {}, srs: {} };   // r – коли востаннє стерто чи відновлено
  for (const [k, v] of Object.entries(o?.done || {})) if (/^\d+-(words|verbs|grammar|translate|story)$/.test(k) && Number.isFinite(v)) r.done[k] = v;
  for (const [k, v] of Object.entries(o?.srs || {})) if (/^\d+([wvpf]\d+|g[a-zäöüß]+)$/.test(k) && Array.isArray(v) && (v.length === 2 || v.length === 3) && v.every(Number.isFinite)) r.srs[k] = v;
  return r;
};
let S = clean(null), canSave = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { canSave = false; }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; } };
const save = () => { store(); later(); };

/* ---------- де зупинився (лише на цьому пристрої) ---------- */
const PKEY = 'grimmstadt-pos';
let P = {}; try { const o = JSON.parse(localStorage.getItem(PKEY) || '{}'); if (o && typeof o === 'object' && !Array.isArray(o)) P = o; } catch {}
const pos = (k, v) => { if (v === undefined) return P[k]; if (v === null) delete P[k]; else P[k] = v; try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch {} };
const nums = (a, max) => Array.isArray(a) && a.every(x => Number.isInteger(x) && x >= 0 && x < max);
const place = (k, N) => { const p = pos(k); return p && nums([p.i], N) && nums([p.ok], p.i + 1) ? p : { i: 0, ok: 0 }; };       // список по черзі
const queue = (k, ids, max) => { const p = pos(k); return p && nums(p.q, max) && p.q.length && nums(p.m, max) && nums(p.ids, max) ? p : { q: ids, m: [], ids }; };       // черга з поверненням помилок
const fromStart = (k, go) => { const d = document.createElement('div'); d.className = 'wrap rs'; d.innerHTML = `<button>${B('Von vorn anfangen', 'Почати спочатку')}</button>`; d.firstChild.onclick = () => { pos(k, null); go(); }; app.append(d); };

/* ---------- повторення: номер сходинки -> через скільки днів ---------- */
const GAP = [0, 1, 3, 7, 16, 35, 90];
const now = () => Math.floor(Date.now() / 1000);
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const rate = (id, ok) => {
  const b = ok ? Math.min(Math.max(S.srs[id]?.[0] || 0, 0) + 1, GAP.length - 1) : 1;
  S.srs[id] = [b, today() + GAP[b], now()]; save();
};
const item = id => {           // "1ggestern" – слово, додане з тексту розділу 1; "1w3" – слово, "1v3" – дієслово, "1p3" – речення на переклад, де була помилка
  const [, n, k, i] = id.match(/^(\d+)([wvpgf])(.+)$/);      // "1f3" – слово уроку, додане в обрані
  if (k === 'g') return L[n]?.gloss[i];
  return k === 'w' || k === 'f' ? L[n]?.words[i] : k === 'v' ? L[n]?.verbs.list[i] : L[n]?.translate[i];
};
const due = () => Object.keys(S.srs).filter(id => !/^\d+f/.test(id) && S.srs[id][0] > 0 && S.srs[id][1] <= today() && item(id));
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- синхронізація через секретний Gist ---------- */
const SYNC = 'grimmstadt-sync', FILE = 'grimmstadt-progress.json';
const syncHost = /\.github\.io$|^localhost$/.test(location.hostname);
let Y = null; try { Y = JSON.parse(localStorage.getItem(SYNC) || 'null'); } catch {}
const keepY = () => { try { Y ? localStorage.setItem(SYNC, JSON.stringify(Y)) : localStorage.removeItem(SYNC); } catch {} };
const merge = (a, b) => {          // стерте або відновлене пізніше перемагає; інакше з'єднуємо
  if (a.r !== b.r) return a.r > b.r ? a : b;
  const m = { v: 1, r: a.r, done: { ...a.done }, srs: { ...a.srs } };
  for (const [k, v] of Object.entries(b.done)) m.done[k] = Math.max(m.done[k] || 0, v);
  const day = x => x[1] - GAP[Math.max(0, Math.min(x[0], GAP.length - 1))];      // коли відповідав востаннє
  for (const [k, v] of Object.entries(b.srs)) { const o = m.srs[k]; if (!o || (v[2] && o[2] ? v[2] > o[2] : day(v) > day(o) || (day(v) === day(o) && v[1] < o[1]))) m.srs[k] = v; }
  return m;
};
const canon = o => JSON.stringify([o.r, Object.entries(o.done).sort(), Object.entries(o.srs).sort()]);
const api = async (path, method = 'GET', body) => {
  const r = await fetch('https://api.github.com' + path, { method, cache: 'no-store', headers: { Authorization: 'Bearer ' + Y.t, Accept: 'application/vnd.github+json', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) });
  if (!r.ok) throw r.status; return r.json();
};
const pack = s => ({ files: { [FILE]: { content: JSON.stringify(s) } } });
const findGist = async () => {
  const hits = [];
  for (let p = 1; p <= 10; p++) { const l = await api(`/gists?per_page=100&page=${p}`); hits.push(...l.filter(g => g.files[FILE])); if (l.length < 100) break; }
  return hits.sort((a, b) => a.created_at < b.created_at ? -1 : 1)[0]?.id;
};
let busy = null, again = false, lateT;
const later = () => { if (Y && syncHost) { clearTimeout(lateT); lateT = setTimeout(sync, 2500); } };
function sync() {
  if (!Y || !syncHost) return Promise.resolve(false);
  if (busy) { again = true; return busy; }
  busy = (async () => {
    try {
      const before = canon(S);
      if (!Y.g) { Y.g = await findGist() || (await api('/gists', 'POST', { description: 'Nacht über Grimmstadt: прогрес', public: false, ...pack(S) })).id; keepY(); }
      const g = await api('/gists/' + Y.g);
      let far = clean(null), whole = false;
      try { far = clean(JSON.parse(g.files[FILE].content)); whole = true; } catch {}
      if (!Y) return false;
      S = merge(S, far); store();
      const sent = canon(S);
      if (!whole || sent !== canon(far)) await api('/gists/' + Y.g, 'PATCH', pack(S));
      if (!Y) return false;
      Y.at = Date.now(); Y.err = ''; keepY();
      if (sent !== before && /^(#home)?$/.test(location.hash) && $('#tab').open === false) route();
      return true;
    } catch (e) {
      if (!Y) return false;
      if (e === 404 && Y.g) { Y.g = ''; again = true; }         // Gist видалено: знайдемо або створимо новий
      const was = Y.err;
      Y.err = e === 401 ? 'Ключ не підійшов або його термін закінчився. Вимкни синхронізацію і встав новий ключ.' : e === 403 || e === 404 ? 'GitHub не пустив. Перевір, чи в ключа є дозвіл gist.' : typeof e === 'number' ? `GitHub відповів помилкою ${e}. Спробую пізніше.` : 'Немає зв’язку. Прогрес збережено тут і відправиться пізніше.';
      keepY(); if (e === 401 && !was) note(Y.err);
      return false;
    } finally { busy = null; if (again) { again = false; later(); } if (location.hash === '#progress') drawSync(); }
  })();
  return busy;
}
function drawSync() {
  const b = $('#sync'); if (!b) return;
  if (!syncHost) { b.innerHTML = '<p class="dim">Синхронізація працює у версії на GitHub, тут її немає.</p>'; return; }
  if (!Y) {
    if ($('#key')) return;
    b.innerHTML = `<p class="dim">Прогрес лежатиме в секретному Gist у твоєму GitHub і сам з’являтиметься на всіх пристроях.</p>
      <ol><li><a target="_blank" rel="noopener" href="https://github.com/settings/tokens/new?scopes=gist&description=Grimmstadt-${Date.now().toString(36).slice(-5)}">Створи ключ на GitHub</a>. Дозвіл <b>gist</b> уже відмічено, інших не додавай. Унизу натисни Generate token.</li><li>Скопіюй ключ і встав сюди. Нікому його не надсилай.</li></ol>
      <input id="key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ключ GitHub" placeholder="ghp_…"><button class="main" id="on">${B('Synchronisierung einschalten', 'Увімкнути синхронізацію')}</button><p id="serr" role="alert"></p>`;
    $('#on').onclick = async () => {
      const t = $('#key').value.trim(), er = $('#serr');
      if (!/^(ghp_|github_pat_)\w+$/.test(t)) { er.textContent = 'Це не схоже на ключ GitHub. Він починається з ghp_.'; return; }
      $('#on').disabled = true; $('#on').innerHTML = B('Moment …', 'З’єдную…'); Y = { t, g: '', at: 0, err: '' };
      const ok = await sync();
      if (ok) { progress(); note2('Synchronisierung ist an', 'Синхронізацію ввімкнено'); }
      else { const m = Y?.err || 'Не вдалося.'; clearTimeout(lateT); Y = null; keepY(); b.innerHTML = ''; drawSync(); $('#serr').textContent = m.replace('Вимкни синхронізацію і встав новий ключ.', 'Створи новий.').replace('Прогрес збережено тут і відправиться пізніше.', 'Спробуй ще раз.'); }
    };
    return;
  }
  if (!Y.at && !Y.err) return;
  const d = new Date(Y.at), when = d.toDateString() === new Date().toDateString() ? 'сьогодні' : d.toLocaleDateString('uk');
  b.innerHTML = `<p>${both(['Die Synchronisierung ist an.', `Увімкнено.${Y.at ? ` Остання: ${when} о ${d.toLocaleTimeString('uk', { hour: '2-digit', minute: '2-digit' })}.` : ''}`])}</p>${Y.err ? `<p class="bad">${esc(Y.err)}</p>` : ''}
    <div class="two"><button class="main second" id="off">${B('Hier ausschalten', 'Вимкнути тут')}</button><button class="main" id="now">${B('Synchronisieren', 'Синхронізувати')}</button></div>`;
  $('#now').onclick = async e => { const b = $('#now'); b.disabled = true; b.innerHTML = B('Moment …', 'Хвилинку…'); if (await sync()) { progress(); note2('Synchronisiert', 'Синхронізовано'); } };
  $('#off').onclick = () => { clearTimeout(lateT); Y = null; keepY(); b.innerHTML = ''; drawSync(); note('Вимкнено на цьому пристрої. Ключ звідси видалено.'); };
}
addEventListener('online', () => sync());
document.addEventListener('visibilitychange', () => sync());

/* ---------- озвучення ---------- */
const synth = window.speechSynthesis;
const say = (text, slow) => {
  if (!synth) return note('Цей браузер не вміє озвучувати текст.');
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[„“…]/g, ' ')); u.lang = 'de-DE'; u.rate = slow ? .8 : .92;
  const vs = synth.getVoices(), v = vs.find(v => /^de/i.test(v.lang));
  if (v) u.voice = v; else if (vs.length) return note('На пристрої немає німецького голосу. Його можна додати в налаштуваннях мовлення.');
  synth.speak(u);
};
let tipT; const show = h => { tip.innerHTML = h; tip.hidden = false; clearTimeout(tipT); tipT = setTimeout(hide, 6000); };
const hide = () => { tip.hidden = true; $$('.g.on').forEach(e => e.classList.remove('on')); };
const note = t => show(esc(t));
const note2 = (de, uk) => show(B(de, uk));

/* ---------- спільні шматки ---------- */
let quitTalk = () => {};       // зупиняє мікрофон і голос, коли виходиш із розмови
const HEAD = { Розділи: 'Kapitel', Слова: 'Wörter', Дієслова: 'Verben', Граматика: 'Grammatik', Переклад: 'Übersetzung', Розділ: 'Geschichte', Розмова: 'Gespräch', Запитання: 'Fragen', Повторення: 'Wiederholung' };
const UA = '<button class="ua" aria-pressed="false" aria-label="Показати український переклад">UA</button>';
const top = (back, label, right = '') => `<header><a href="${back}"><i>←</i><span class="hl">${B(HEAD[label], label)}</span></a><span id="cnt">${right}</span>${UA}<button id="tb">${B('Tabelle', 'Таблиця')}</button><button id="mb" aria-expanded="false" aria-controls="menu">${B('Menü', 'Меню')}</button></header><nav id="menu" aria-label="Меню" hidden></nav>`;
const paint = h => { quitTalk(); hide(); document.body.classList.remove('uk'); if ($('#tab').open) $('#tab').close(); synth?.cancel(); app.innerHTML = h; scrollTo(0, 0); };
const go = h => { if (location.hash === h) route(); else location.hash = h; };
const STEPS = [['words', 'Wörter', 'Слова'], ['verbs', 'Verben', 'Дієслова'], ['grammar', 'Grammatik', 'Граматика'], ['translate', 'Übersetzung', 'Переклад'], ['story', 'Geschichte', 'Розділ історії']];
const doneN = n => STEPS.filter(s => `${n}-${s[0]}` in S.done).length;
const finish = (n, s, v = 1) => { const k = `${n}-${s}`; S.done[k] = Math.max(S.done[k] || 0, v); save(); };

/* ---------- список розділів і меню ---------- */
const PARTS = [['words', 'Wörter: kennenlernen', 'Слова: знайомство'], ['test', 'Wörter: testen', 'Слова: перевірка'], ['verbs', 'Verben', 'Дієслова'], ['grammar', 'Grammatik', 'Граматика'], ['translate', 'Übersetzung', 'Переклад'], ['story', 'Geschichte', 'Розділ історії'], ['talk', 'Gespräch mit Claude', 'Розмова з Claude']];
const DONE = B('fertig', 'готово');
const mark = (n, k) => {
  const v = S.done[`${n}-${k === 'test' ? 'words' : k}`], l = L[n];
  if (k === 'words' || k === 'talk') return '';
  if (k === 'test') { const u = unseen(n).length; return u === l.words.length ? '' : u ? B(`noch ${u}`, `ще ${u}`) : DONE; }
  return v === undefined ? '' : k === 'translate' ? `${v} / ${l.translate.length}` : k === 'story' ? `${v} / ${l.quiz.length}` : DONE;
};
const chapters = open => PLAN.map(p => {
  const b = `<b>${p.n}</b><span><strong lang="de">${esc(p.title)}</strong><small>${B(esc(p.topicDe), esc(p.topic))}</small></span>`;
  return (p.part ? `<li class="part">${B(esc(p.partDe), esc(p.part))}</li>` : '') + (L[p.n] ? `<li><details ${p.n === open ? 'open' : ''}><summary>${b}<span class="pc">${doneN(p.n) === STEPS.length ? B('fertig', 'пройдено') : `${doneN(p.n)} / ${STEPS.length}`}</span></summary>
    <ul>${PARTS.map(([k, t, u]) => { const h = `#lesson-${p.n}-${k}`; return `<li><a href="${h}" ${location.hash === h ? 'aria-current="page"' : ''}><span>${B(t, u)}</span><em>${mark(p.n, k)}</em></a></li>`; }).join('')}</ul></details></li>`
    : `<li><div>${b}<span class="pc">${B('bald', 'незабаром')}</span></div></li>`);
}).join('');
const menu = on => {
  const m = $('#menu'), b = $('#mb'); if (!m) return;
  if (on) {
    const d = due().length, n = +(location.hash.match(/lesson-(\d+)/)?.[1] || 0);
    m.innerHTML = `<a class="ml" href="#home"><span>${B('Startseite', 'Головна')}</span></a>${d ? `<a class="ml" href="#review"><span>${B('Wiederholen', 'Повторити')}</span><em>${d}</em></a>` : ''}<a class="ml" href="#words"><span>${B('Meine Wörter', 'Мої слова')}</span></a><a class="ml" href="#tables"><span>${B('Grammatiktabellen', 'Таблиця відмінювань')}</span></a><a class="ml" href="#progress"><span>${B('Mein Fortschritt', 'Мій прогрес')}</span></a><ol class="chapters">${chapters(n)}</ol>`;
  }
  m.hidden = !on; b.setAttribute('aria-expanded', on); b.innerHTML = on ? B('Schließen', 'Закрити') : B('Menü', 'Меню');
};
document.addEventListener('click', e => {
  if (e.target.closest('#mb')) return menu($('#menu').hidden);
  const a = e.target.closest('#menu a, header a');
  if (a) { if (a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } return; }
  if ($('#menu') && !$('#menu').hidden && !e.target.closest('#menu')) menu(false);
});
document.addEventListener('click', e => {       // переклад: UA – для всього екрана, дотик до напису – лише для нього
  const u = e.target.closest('.ua');
  if (u) { const on = document.body.classList.toggle('uk'); u.setAttribute('aria-pressed', on); return; }
  const x = e.target.closest('.bd,.dl'); if (x && !x.closest('button,a,summary') && x.nextElementSibling?.matches('.bu,.ul')) x.nextElementSibling.classList.toggle('show');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu') && !$('#menu').hidden) { menu(false); $('#mb').focus(); } });

/* ---------- головна ---------- */
function home() {
  const d = due().length, ready = PLAN.filter(p => L[p.n]);
  const cur = ready.find(p => doneN(p.n) < STEPS.length), fresh = !Object.keys(S.done).length;
  paint(`${UA}<div class="poster"></div><div class="wrap">
    <div class="intro"><h1>Nacht über Grimmstadt</h1>
    <p>${both(['In dieser Stadt wohnen Figuren aus den Märchen. Aber jemand stiehlt das Ende ihrer Geschichten, und dann verschwinden auch Menschen. Detektiv Emil Falk sucht den Dieb. Hilf ihm!', 'У цьому місті живуть герої казок. Але хтось краде кінці їхніх історій, і тоді зникають і люди. Детектив Еміль Фальк шукає злодія. Допоможи йому!'])}</p></div>
    <div class="acts">
      ${d ? `<button class="main" data-go="#review">${B(`${d} ${d === 1 ? 'Karte' : 'Karten'} wiederholen`, `Повторити ${d} ${plural(d, 'картку', 'картки', 'карток')}`)}</button>` : ''}
      ${cur ? `<button class="main ${d ? 'second' : ''}" data-go="#lesson-${cur.n}">${fresh ? B('Den Fall beginnen', 'Почати справу') : B(`Weiter mit Kapitel ${cur.n}`, `Продовжити розділ ${cur.n}`)}</button>` : d ? '' : `<p>${both(['Alle Kapitel sind fertig. Komm morgen wieder und wiederhole die Wörter!', 'Усі розділи пройдено. Повертайся завтра й повтори слова!'])}</p>`}
    </div>
    <ol class="chapters">${chapters(cur?.n)}</ol>
    <button class="main second" data-go="#words" style="margin:20px 0 0">${B('Meine Wörter', 'Мої слова')}</button>
    <button class="main second" data-go="#tables" style="margin:10px 0">${B('Grammatiktabellen', 'Таблиця відмінювань')}</button>
    <button class="main second" data-go="#progress">${B('Mein Fortschritt', 'Мій прогрес і резервна копія')}</button></div>`);
  $('.poster').append($('#poster').content.cloneNode(true));
}

/* ---------- урок ---------- */
const unseen = n => L[n].words.map((_, k) => k).filter(k => !S.srs[`${n}w${k}`]);
function lesson(n) {
  const l = L[n], next = STEPS.find(s => !(`${n}-${s[0]}` in S.done))?.[0];
  const sub = { words: B(`${l.words.length} Wörter mit Beispielen`, `${l.words.length} ${plural(l.words.length, 'слово', 'слова', 'слів')} із прикладами`), verbs: B(esc(l.verbs.titleDe), esc(l.verbs.title)), grammar: B(esc(l.topicDe), esc(l.topic)), translate: B(`${l.translate.length} Sätze auf Deutsch schreiben`, `${l.translate.length} ${plural(l.translate.length, 'речення', 'речення', 'речень')} написати німецькою`), story: B(`Lesen und ${l.quiz.length} Fragen`, `Читання і ${l.quiz.length} запитання`) };
  paint(top('#home', 'Розділи') + `<div class="wrap" style="padding-top:28px">
    <p class="dim" style="margin:0 0 4px">Kapitel ${n}</p><h2 class="bd" lang="de">${esc(l.title)}</h2><p class="bu" style="margin:8px 0 0;font-size:16px">${esc(l.uk)}</p>
    <ul class="steps">${STEPS.map(([k, t, u]) => {
      const v = S.done[`${n}-${k}`];
      const r = v === undefined ? '' : k === 'translate' ? `${v} / ${l.translate.length}` : k === 'story' ? `${v} / ${l.quiz.length}` : k === 'words' && unseen(n).length ? B(`noch ${unseen(n).length}`, `ще ${unseen(n).length}`) : DONE;
      return `<li><a href="#lesson-${n}-${k === 'words' && pos(`${n}-test`) ? 'test' : k}" class="${k === next ? 'next' : ''}"><strong><span lang="de">${t}</span> <i>${u}</i></strong><small>${sub[k]}</small><em>${r}</em></a></li>`;
    }).join('')}</ul>
    ${l.talk ? `<a class="talk" href="#lesson-${n}-talk"><strong><span lang="de">Gespräch mit Claude</span> <i>Розмова з Claude</i></strong><small>${B(`Extra: Sprich Deutsch! Dein Gegenüber: ${esc(l.talk.who)}`, `Додатково: говори німецькою! Твій співрозмовник: ${esc(l.talk.uk)}`)}</small></a>` : ''}
    <p>${both(['Die ganze Lektion dauert etwa eine halbe Stunde. Du kannst auch jeden Tag nur einen Schritt machen.', 'Весь урок займає близько пів години. Можна робити й по одному кроку на день.'])}</p></div>`);
}

/* ---------- картка слова ---------- */
const word = w => { const m = w[0].match(/^(der|die|das) (.+)/); return m ? `<span class="${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(w[0]); };
const prep = w => (w[5] || '').split('+')[0].trim();
const bare = w => w[3].replace(/[[\]]/g, '');
const voice = w => `${w[0]} ${prep(w)}. ${bare(w)}`;
const DIES = /\b(der|die|das|den|dem)\b/i, DEM = { der: 'er', die: 'e', das: 'es', den: 'en', dem: 'em' };      // der – dieser, das – dieses: теж правильно
const gapTask = w => {            // речення з пропуском замість слова
  const gap = w[3].match(/\[(.+?)\]/)[1], noun = /^(der|die|das) /.test(w[0]), tail = gap.split(' ').at(-1);
  const h = !noun ? (w[1] ? [['Verb', 'дієслово'], /^sich /.test(w[0]) && ['sich in der richtigen Form', 'sich у потрібній формі'], prep(w) && gap.split(' ').includes(prep(w)) && ['Präposition', 'прийменник'], /^[dD](er|ie|as|en|em)$/.test(tail) ? ['Artikel', 'артикль'] : /^ein/.test(tail) ? ['unbestimmter Artikel', 'неозначений артикль'] : tail === 'mir' ? ['Pronomen', 'займенник'] : ''].filter(Boolean).reduce((a, x) => a ? [`${a[0]} + ${x[0]}`, `${a[1]} + ${x[1]}`] : x, null) : null)
    : /^k?ein/i.test(gap) ? (/^k/i.test(gap) ? ['Nomen mit kein', 'іменник із kein'] : ['Nomen mit unbestimmtem Artikel', 'іменник із неозначеним артиклем']) : /^mein/i.test(gap) ? ['Nomen mit mein', 'іменник із mein'] : ['Nomen mit bestimmtem Artikel', 'іменник з означеним артиклем'];
  return { t: 'f', top: w[2], ask: h ? B(`Schreib auf Deutsch: ${h[0]}`, `Впиши німецькою: ${h[1]}`) : B('Schreib auf Deutsch', 'Впиши німецькою'), q: w[3].replace(/\[.+?\]/, '___'), sub: w[4], a: DIES.test(gap) ? [gap, gap.replace(DIES, x => (/^D/.test(x) ? 'D' : 'd') + 'ies' + DEM[x.toLowerCase()])] : [gap], noun, voice: bare(w),
    e: w[0] + (w[5] ? ` ${w[5]}` : '') + (w[1] ? `, ${w[1]}` : '') };
};
const back = w => `<div class="w" lang="de">${word(w)}</div>${w[1] ? `<div class="pl" lang="de">${esc(w[1])}</div>` : ''}${w[5] ? `<div class="gov" lang="de">${esc(w[5])}</div>` : ''}<div class="tr">${esc(w[2])}</div>
  <p class="ex"><span lang="de">${esc(bare(w))}</span><small>${esc(w[4])}</small></p><button class="say" id="say">${B('Anhören', 'Послухати')}</button>`;
function card(box, w, dir, cb) {     // dir: 'de' – питаємо німецьке, 'uk' – українське
  const noun = /^(der|die|das) /.test(w[0]);
  box.innerHTML = `<div class="card"><div class="w" lang="${dir}">${dir === 'de' ? esc(w[0].replace(/^(der|die|das) /, '')) : esc(w[2])}</div>
    <div class="hint">${dir === 'de' ? (noun ? B('Welcher Artikel? Was bedeutet das?', 'Який артикль? Що це означає?') : prep(w) ? B('Was bedeutet das? Welche Präposition?', 'Що це означає? Який прийменник?') : w[5] ? B('Was bedeutet das? Welcher Kasus?', 'Що це означає? Який відмінок?') : B('Was bedeutet das?', 'Що це означає?')) : (noun ? B('Wie heißt das auf Deutsch? Mit Artikel!', 'Як це німецькою? З артиклем!') : prep(w) ? B('Wie heißt das auf Deutsch? Mit Präposition!', 'Як це німецькою? З прийменником!') : B('Wie heißt das auf Deutsch?', 'Як це німецькою?'))}</div></div>
    <button class="main" id="flip">${B('Zeigen', 'Показати')}</button>`;
  $('#flip').onclick = () => {
    box.innerHTML = `<div class="card">${back(w)}</div><div class="two"><button class="main second" id="no">${B('Weiß ich noch nicht', 'Ще не знаю')}</button><button class="main" id="yes">${B('Weiß ich', 'Знаю')}</button></div>`;
    $('#say').onclick = () => say(voice(w));
    $('#no').onclick = () => cb(false); $('#yes').onclick = () => cb(true); $('#yes').focus({ preventScroll: true });
  };
  $('#flip').focus({ preventScroll: true });
}
const frame = (href, label) => { paint(top(href, label) + '<div class="bar"><i style="width:0"></i></div><div class="wrap" id="box"></div>'); return $('#box'); };
const step = (i, n) => { $('.bar i').style.width = i / n * 100 + '%'; $('#cnt').textContent = `${Math.min(i + 1, n)} / ${n}`; };
const end = (big, text, btns) => paint(top('#home', 'Розділи') + `<div class="wrap end">${big ? `<div class="big">${big}</div>` : ''}<h2 class="uih">${text[0]}</h2><p style="margin:14px 0 24px">${text[1]}</p><div class="acts">${btns.map((b, i) => `<button class="main ${i ? 'second' : ''}" data-go="${b[0]}">${b[1]}</button>`).join('')}</div></div>`);

/* ---------- слова: знайомство, потім самоперевірка ---------- */
function words(n, quick) {
  const l = L[n], box = frame(`#lesson-${n}`, 'Слова'), fresh = unseen(n);
  const ids = fresh.length ? fresh : l.words.map((_, k) => k), N = ids.length, W = i => l.words[ids[i]];
  let i = Math.max(0, ids.indexOf(pos(`${n}-meet`)));
  const meet = () => {
    if (i === N) { pos(`${n}-meet`, null); return test(); }
    pos(`${n}-meet`, ids[i]); step(i, N);
    box.innerHTML = `<div class="card">${back(W(i))}</div><div class="two"><button class="main second" id="prev" ${i ? '' : 'disabled'}>${B('Zurück', 'Назад')}</button><button class="main" id="nx">${i < N - 1 ? B('Weiter', 'Далі') : B('Teste dich', 'Перевір себе')}</button></div>`;
    $('#say').onclick = () => say(voice(W(i)));
    $('#prev').onclick = () => { i--; meet(); }; $('#nx').onclick = () => { i++; meet(); };
  };
  const test = () => {
    const key = `${n}-test`, p = queue(key, mix(ids), l.words.length), q = [...p.q], missed = new Set(p.m), N = p.ids.length; let ok = N - new Set(q).size;
    if (ok || missed.size) fromStart(key, () => words(n, true));
    const turn = () => {
      if (q.length) pos(key, { q: [...q], m: [...missed], ids: p.ids }); else pos(key, null);
      if (!q.length) { pos(`${n}-meet`, null); finish(n, 'words'); return end('', [B('Wörter gelernt!', 'Слова вивчено!'), B(`${N - missed.size} von ${N} waren sofort richtig. Morgen wiederholst du sie.`, `${N - missed.size} з ${N} ти вписав одразу правильно. Завтра повториш їх.`)], [[`#lesson-${n}-verbs`, B('Zu den Verben', 'До дієслів')], [`#lesson-${n}`, B('Zur Lektion', 'До уроку')]]); }
      step(ok, N); const k = q.shift();
      task(box, gapTask(l.words[k]), y => {
        if (y) { ok++; const id = `${n}w${k}`; if (!S.srs[id]) rate(id, true); else if (missed.has(k)) rate(id, false); }
        else { missed.add(k); q.splice(Math.min(3, q.length), 0, k); }
        turn();
      });
    };
    turn();
  };
  quick ? test() : meet();
}

/* ---------- відмінювання дієслів ---------- */
const WHO = ['ich', 'du', 'er, sie, es', 'wir', 'ihr', 'sie, Sie'];
const forms = v => v[2].split(', ');
const conjTable = list => `<div class="vt"><table><thead><tr><th></th>${list.map(v => `<th scope="col" lang="de">${esc(v[0])}</th>`).join('')}</tr></thead><tbody>${WHO.map((p, i) => `<tr><th scope="row" lang="de">${p}</th>${list.map(v => `<td lang="de">${v[3].includes(i) ? `<mark>${esc(forms(v)[i])}</mark>` : esc(forms(v)[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function conj(box, v, cb, task) {
  const f = forms(v), ask = [0, 1, 2, 4];      // wir і sie збігаються зі словниковою формою, крім sein
  if (v[0] === 'sein') ask.splice(3, 0, 3);
  box.innerHTML = `<div class="task"><div class="top" lang="de">${esc(v[0])}</div><div class="tr1">${esc(v[1])}</div><div class="dim">${task || B('Schreib die Formen im Präsens', 'Впиши форми теперішнього часу')}</div>
    <div class="cj">${WHO.map((p, i) => `<label for="c${i}" lang="de">${p}</label>${ask.includes(i) ? `<input id="c${i}" data-c="${i}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">` : `<span class="given" lang="de">${esc(f[i])}</span>`}`).join('')}</div>
    <div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div><button class="main" id="chk">${B('Prüfen', 'Перевірити')}</button><div id="res" aria-live="polite"></div></div>`;
  const ins = $$('[data-c]', box); let cur = ins[0];
  const check = () => {
    const empty = ins.filter(i => !i.value.trim());
    if (empty.length === ins.length) return ins[0].focus();
    let bad = 0;
    ins.forEach(i => {
      const right = f[i.dataset.c], mine = i.value.trim().replace(/^(ich|du|er|sie|es|wir|ihr)\s+/i, ''), ok = flat(mine) === flat(right);
      if (!ok) bad++;
      const s = document.createElement('span'); s.className = ok ? 'given y' : 'given n'; s.lang = 'de';
      s.innerHTML = ok ? esc(right) : `${mine ? `<s>${esc(mine)}</s> ` : ''}<b>${esc(right)}</b>`; i.replaceWith(s);
    });
    $('.keys', box).remove(); $('#chk').remove();
    $('#res').innerHTML = `<div class="res ${bad ? 'n' : 'y'}"><b>${bad ? `${ins.length - bad} / ${ins.length}` : B('Richtig!', 'Правильно!')}</b><button id="say">${B('Anhören', 'Послухати')}</button></div><button class="main" id="nx">${B('Weiter', 'Далі')}</button>`;
    $('#say').onclick = () => say(f.map((x, i) => `${WHO[i].split(',')[0]} ${x}`).join('. '), true);
    $('#nx').onclick = () => cb(!bad); $('#nx').focus({ preventScroll: true }); $('#nx').scrollIntoView({ block: 'nearest' });
  };
  ins.forEach((i, k) => { i.onfocus = () => cur = i; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ins[k + 1] ? ins[k + 1].focus() : check(); } }; });
  $$('[data-k]', box).forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { cur.setRangeText(b.dataset.k, cur.selectionStart, cur.selectionEnd, 'end'); cur.focus(); }; });
  $('#chk').onclick = check; ins[0].focus({ preventScroll: true });
}
const vtask = n => L[n].verbs.taskDe ? B(esc(L[n].verbs.taskDe), esc(L[n].verbs.task)) : '';
function verbs(n) {
  const v = L[n].verbs, N = v.list.length;
  paint(top(`#lesson-${n}`, 'Дієслова') + `<div class="wrap gram"><h2 class="uih">${B(esc(v.titleDe), esc(v.title))}</h2><div style="margin-top:16px">${v.text}</div>${conjTable(v.list)}<button class="main" id="ok" style="margin-top:16px">${B('Üben', 'Потренуватися')}</button></div>`);
  $('#ok').onclick = () => {
    const box = frame(`#lesson-${n}`, 'Дієслова'), key = `${n}-verbs`, p = queue(key, v.list.map((_, k) => k), N), q = [...p.q], missed = new Set(p.m); let ok = N - new Set(q).size;
    if (ok || missed.size) fromStart(key, () => { verbs(n); $('#ok').click(); });
    const turn = () => {
      if (q.length) pos(key, { q: [...q], m: [...missed], ids: p.ids }); else pos(key, null);
      if (!q.length) { finish(n, 'verbs'); return end('', [B('Verben geschafft!', 'Дієслова пройдено!'), B(`${N - missed.size} von ${N} waren sofort richtig. Morgen wiederholst du sie.`, `${N - missed.size} з ${N} одразу без помилок. Завтра повториш їх.`)], [[`#lesson-${n}-grammar`, B('Zur Grammatik', 'До граматики')], [`#lesson-${n}`, B('Zur Lektion', 'До уроку')]]); }
      step(ok, N); const k = q.shift();
      conj(box, v.list[k], y => {
        if (y) { ok++; const id = `${n}v${k}`; if (!S.srs[id]) rate(id, true); else if (missed.has(k)) rate(id, false); }
        else { missed.add(k); q.splice(Math.min(1, q.length), 0, k); }
        turn();
      }, vtask(n));
    };
    turn();
  };
}

/* ---------- граматика ---------- */
function grammar(n) {
  paint(top(`#lesson-${n}`, 'Граматика') + `<div class="wrap gram"><h2 class="uih">${B(esc(L[n].topicDe), esc(L[n].topic))}</h2><div style="margin-top:16px">${L[n].grammar}</div><button class="main" id="ok" style="margin-top:24px">${B('Verstanden! Zur Übersetzung', 'Зрозуміло! До перекладу')}</button></div>`);
  $('#ok').onclick = () => { finish(n, 'grammar'); go(`#lesson-${n}-translate`); };
}

/* ---------- вправи ---------- */
const norm = s => s.trim().toLowerCase().replace(/[.,!?„“"”»«]/g, '').replace(/\s+/g, ' ');
const flat = s => norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const KEYS = ['ä', 'ö', 'ü', 'ß'];
function task(box, t, cb) {
  const right = t.t === 'c' ? t.o[t.a] : t.t === 'o' ? t.w.join(' ') + '.' : t.a[0];
  const full = t.t === 'c' && !t.q.includes('___') ? right : t.q ? t.q.replace('___', right) : right;
  const ask = t.ask || { c: B('Wähle die richtige Antwort', 'Вибери правильну відповідь'), f: B('Schreib das Wort in der richtigen Form', 'Впиши слово в потрібній формі'), o: B('Bilde einen Satz', 'Склади речення'), t: B('Übersetze ins Deutsche', 'Переклади німецькою') }[t.t];
  const q = t.q ? esc(t.q).replace('___', '<span aria-label="пропуск">_____</span>') + (t.h ? ` <span class="dim">(${esc(t.h)})</span>` : '') : esc(t.uk);
  const field = `<input id="in" aria-label="Відповідь" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div><button class="main" id="chk">${B('Prüfen', 'Перевірити')}</button>${t.top ? `<button class="main second" id="skip">${B('Das habe ich vergessen', 'Не пам’ятаю')}</button>` : ''}`;
  box.innerHTML = `<div class="task">${t.top ? `<div class="top">${esc(t.top)}</div>` : ''}<div class="dim">${ask}</div><div class="q" lang="${t.q ? 'de' : 'uk'}">${q}</div>${t.sub ? `<p class="dim sub">${esc(t.sub)}</p>` : ''}<div id="area">${
    t.t === 'c' ? `<div class="opts">${t.o.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`
    : t.t === 'o' ? `<div class="line"></div><div class="tiles"></div><button class="main" id="chk" disabled>${B('Prüfen', 'Перевірити')}</button>` : field}</div><div id="res" aria-live="polite"></div></div>`;
  const result = (ok, extra = '') => {
    $$('#area button, #area input').forEach(b => b.disabled = true); $('#chk')?.remove(); $('#skip')?.remove(); $('.keys')?.remove();
    $('#res').innerHTML = `<div class="res ${ok ? 'y' : 'n'}"><b>${ok ? B('Richtig!', 'Правильно!') : B('Nicht ganz', 'Не зовсім')}</b>${ok && t.t === 'c' ? '' : `<p class="a" lang="de">${esc(full)}</p>`}<p>${extra}${esc(t.e)}</p>${t.voice ? `<button id="say">${B('Anhören', 'Послухати')}</button>` : ''}</div><button class="main" id="nx">${B('Weiter', 'Далі')}</button>`;
    if (t.voice) $('#say').onclick = () => say(t.voice);
    $('#nx').onclick = () => cb(ok); $('#nx').focus({ preventScroll: true }); $('#nx').scrollIntoView({ block: 'nearest' });
  };
  if (t.t === 'c') $$('.opts button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; $$('.opts button')[t.a].classList.add('good'); if (i !== t.a) b.classList.add('bad'); result(i === t.a);
  });
  else if (t.t === 'o') {
    let pool = mix(t.w.map((_, i) => i)); if (pool.every((x, i) => x === i)) pool.reverse();
    let used = [];
    const draw = () => {
      $('.line').innerHTML = used.map(i => `<button data-u="${i}">${esc(t.w[i])}</button>`).join('');
      $('.tiles').innerHTML = pool.filter(i => !used.includes(i)).map(i => `<button data-p="${i}">${esc(t.w[i])}</button>`).join('');
      $$('[data-u]').forEach(b => b.onclick = () => { used = used.filter(i => i !== +b.dataset.u); draw(); });
      $$('[data-p]').forEach(b => b.onclick = () => { used.push(+b.dataset.p); draw(); });
      $('#chk').disabled = used.length < t.w.length;
    };
    draw(); $('#chk').onclick = () => result(used.map(i => t.w[i]).join(' ') === t.w.join(' '));
  } else {
    const inp = $('#in');
    $$('[data-k]').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { inp.setRangeText(b.dataset.k, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); }; });
    const check = () => {
      if (!inp.value.trim()) return inp.focus();
      const hit = t.a.some(a => norm(a) === norm(inp.value)), near = !hit && t.a.some(a => flat(a) === flat(inp.value));
      let why = near ? 'Зверни увагу на літери ä, ö, ü, ß. ' : '';
      if (t.noun) {
        const mine = inp.value.trim().split(/\s+/), need = t.a[0].split(' '), last = flat(mine.at(-1)) === flat(need.at(-1));
        if ((hit || near) && !/^[A-ZÄÖÜ]/.test(mine.at(-1))) why += 'Іменники пишемо з великої літери. ';
        else if (!hit && !near && last) why = mine.length < need.length ? 'Слово правильне, але бракує артикля. ' : 'Слово правильне, а артикль інший. ';
      }
      if (t.top && !t.noun && !hit && !near && t.a[0].includes(' ')) {
        const mine = flat(inp.value).split(' '), need = flat(t.a[0]).split(' '), what = need.at(-1) === 'mir' ? 'займенник' : 'артикль';
        if (mine[0] === need[0] && mine.length === need.length && mine.slice(0, -1).join() === need.slice(0, -1).join()) why = `Майже: ${what} інший. `;
        else if (mine.join() === need.slice(0, -1).join()) why = `Майже: бракує ще одного слова, це ${what}. `;
        else if (mine[0] === need[0]) why = 'Дієслово правильне, перевір решту. ';
      }
      const dies = !hit && !near && t.a[1]?.match(/\bdies\w+/i)?.[0];
      if (dies && /\bdies\w*/i.test(inp.value) && flat(inp.value).replace(/\bdies\w*/, '') === flat(t.a[1]).replace(/\bdies\w*/, '')) why = `Майже: закінчення інше. Тут ${t.a[0].match(DIES)[0].toLowerCase()} або ${dies.toLowerCase()}. `;
      result(hit || near, why);
    };
    if (t.top) { $('#skip').onclick = () => result(false); inp.focus({ preventScroll: true }); }
    $('#chk').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } };
  }
}
/* ---------- переклад ---------- */
const expand = p => { const m = p.match(/\{([^{}]*)\}/); return m ? m[1].split('|').flatMap(x => expand(p.replace(m[0], x))) : [p]; };
const toks = s => s.trim().replace(/[.,!?„“"”»«;:]/g, ' ').split(/\s+/).filter(Boolean);
const align = (a, b) => {            // найдовша спільна послідовність слів: що збіглося, а що ні
  const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = flat(a[i]) === flat(b[j]) ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const A = new Set(), B = new Set(); let i = 0, j = 0;
  while (i < n && j < m) if (flat(a[i]) === flat(b[j])) { A.add(i++); B.add(j++); } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++;
  return { A, B, cost: n + m - 2 * d[0][0] };
};
function trans(box, t, cb, draft) {
  const all = t[1].flatMap(expand), mark = /\?$/.test(t[0]) ? '?' : '.';
  box.innerHTML = `<div class="task"><div class="dim">${B('Übersetze ins Deutsche', 'Переклади німецькою')}</div><div class="q" lang="uk">${esc(t[0])}</div>
    <textarea id="in" rows="2" lang="de" aria-label="Переклад" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
    <div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>
    <button class="main" id="chk">${B('Prüfen', 'Перевірити')}</button><div class="two" id="aid"><button class="main second" id="hint">${B('Tipp', 'Підказка')}</button><button class="main second" id="skip">${B('Weiß ich nicht', 'Не знаю')}</button></div><p id="hw" lang="de" hidden>${esc(t[2])}</p><div id="res" aria-live="polite"></div></div>`;
  const inp = $('#in');
  $$('[data-k]', box).forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { inp.setRangeText(b.dataset.k, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); }; });
  if (draft) { inp.value = draft.v; inp.addEventListener('input', () => draft.keep(inp.value)); $$('[data-k]', box).forEach(b => b.addEventListener('click', () => draft.keep(inp.value))); }
  const done = given => {
    draft?.keep('');
    const mine = toks(given), best = all.map(v => { const w = toks(v); return { v, w, ...align(mine, w) }; }).reduce((a, b) => b.cost < a.cost ? b : a), ok = mine.length > 0 && best.cost === 0;
    const tips = [];
    if (ok && mine.some((w, i) => w.toLowerCase() !== best.w[i].toLowerCase())) tips.push('Зверни увагу на літери ä, ö, ü, ß.');
    if (ok && mine.some((w, i) => i && /^[A-ZÄÖÜ]/.test(best.w[i]) && !/^[A-ZÄÖÜ]/.test(w))) tips.push('Іменники пишемо з великої літери.');
    if (!ok && mine.length === best.w.length && [...mine].map(flat).sort().join() === [...best.w].map(flat).sort().join()) tips.push('Слова правильні, а порядок інший.');
    inp.disabled = true; $('#chk').remove(); $('#aid').remove(); $('.keys', box).remove(); $('#hw').hidden = true;
    const line = (w, set, tag) => w.map((x, i) => set.has(i) ? esc(x) : `<${tag}>${esc(x)}</${tag}>`).join(' ');
    $('#res').innerHTML = `<div class="res ${ok ? 'y' : 'n'}"><b>${ok ? B('Richtig!', 'Правильно!') : mine.length ? B('Nicht ganz', 'Не зовсім') : B('Hier ist die Antwort', 'Ось відповідь')}</b>
      ${!ok && mine.length ? `<p class="a mine" lang="de">${line(mine, best.A, 's')}</p>` : ''}<p class="a" lang="de">${ok || !mine.length ? esc(best.v) : line(best.w, best.B, 'mark')}${mark}</p>
      <p>${tips.map(esc).join(' ')} ${esc(t[3])}</p><button id="say">${B('Anhören', 'Послухати')}</button></div><button class="main" id="nx">${B('Weiter', 'Далі')}</button>${!ok && mine.length ? `<button class="main second" id="mineok">${B('Meine Antwort ist auch richtig', 'Мій варіант теж правильний')}</button>` : ''}`;
    $('#say').onclick = () => say(best.v + mark);
    $('#nx').onclick = () => cb(ok); if ($('#mineok')) $('#mineok').onclick = () => cb(true);
    $('#nx').focus({ preventScroll: true }); $('#nx').scrollIntoView({ block: 'nearest' });
  };
  const check = () => toks(inp.value).length ? done(inp.value) : inp.focus();
  $('#chk').onclick = check; $('#skip').onclick = () => done('');
  $('#hint').onclick = () => { $('#hw').hidden = false; $('#hint').disabled = true; inp.focus(); };
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
  inp.focus({ preventScroll: true });
}
function translate(n) {
  const l = L[n], box = frame(`#lesson-${n}`, 'Переклад'), N = l.translate.length, key = `${n}-translate`, p = place(key, N); let { i, ok } = p, d = typeof p.d === 'string' ? p.d : '';
  if (i) fromStart(key, () => translate(n));
  const turn = () => {
    if (i === N) {
      pos(key, null);
      finish(n, 'translate', ok); const bad = N - ok;
      return end(`${ok} / ${N}`, [ok >= N * .85 ? B('Saubere Arbeit!', 'Чиста робота!') : ok >= N * .6 ? B('Der Fall kommt voran', 'Справа рухається') : B('Lies die Grammatik noch einmal', 'Перечитай граматику ще раз'), bad ? B(`Morgen wiederholst du ${bad} ${bad === 1 ? 'Satz' : 'Sätze'} mit Fehlern.`, `Завтра повториш ${bad} ${plural(bad, 'речення', 'речення', 'речень')} з помилками.`) : B('Kein Fehler!', 'Жодної помилки!')],
        ok >= N * .6 ? [[`#lesson-${n}-story`, B('Die Geschichte lesen', 'Читати розділ')], [`#lesson-${n}-translate`, B('Noch einmal', 'Ще раз')]] : [[`#lesson-${n}-grammar`, B('Zur Grammatik', 'До граматики')], [`#lesson-${n}-story`, B('Die Geschichte lesen', 'Читати розділ')]]);
    }
    step(i, N); trans(box, l.translate[i], y => { if (y) ok++; else rate(`${n}p${i}`, false); i++; d = ''; pos(key, { i, ok }); turn(); }, { v: d, keep: x => pos(key, { i, ok, d: x }) });
  };
  turn();
}

/* ---------- розділ ---------- */
const WORD = /([A-Za-zÄÖÜäöüß]+)/;
function story(n) {
  const l = L[n];
  paint(top(`#lesson-${n}`, 'Розділ') + `<div class="wrap story"><h2 lang="de">${esc(l.title)}</h2><div class="lead">${both(['Tippe auf ein Wort. Dann siehst du die Übersetzung und kannst dir das Wort merken.', 'Торкнися слова. Тоді побачиш переклад і зможеш додати слово до своїх.'])}</div>
    ${l.story.map((p, i) => `<section><p lang="de">${p[0].split(WORD).map((w, k) => k % 2 ? `<span class="g">${w}</span>` : esc(w)).join('')}</p>
      <div class="tools"><button data-s="${i}">${B('Anhören', 'Послухати')}</button><button data-u="${i}" aria-expanded="false">${B('Übersetzung', 'Переклад')}</button></div><p class="uk" id="uk${i}" hidden>${esc(p[1])}</p></section>`).join('')}
    <p class="src">${l.source ? esc(l.source) : B('Dieser Text ist neu geschrieben, nach Motiven aus alten Märchen.', 'Цей текст написано для курсу за мотивами старих казок.')}</p>
    <button class="main" id="quiz" style="margin-top:24px;font-family:var(--ui)">${B('Zu den Fragen', 'До запитань')}</button></div>`);
  $('.story').onclick = e => {
    const g = e.target.closest('.g'), s = e.target.closest('[data-s]'), u = e.target.closest('[data-u]');
    if (g) { const w = g.textContent; hide(); g.classList.add('on'); wordTip(n, w.toLowerCase(), w); }
    else hide();
    if (s) say(l.story[s.dataset.s][0], true);
    if (u) { const p = $('#uk' + u.dataset.u); p.hidden = !p.hidden; u.setAttribute('aria-expanded', !p.hidden); u.innerHTML = p.hidden ? B('Übersetzung', 'Переклад') : B('Ausblenden', 'Сховати'); }
  };
  if (pos(`${n}-story`) > 0) scrollTo(0, pos(`${n}-story`));
  $('#quiz').onclick = () => {
    const box = frame(`#lesson-${n}`, 'Запитання'), N = l.quiz.length, key = `${n}-quiz`; let { i, ok } = place(key, N);
    const turn = () => {
      if (i === N) {
        pos(key, null); pos(`${n}-story`, null);
        finish(n, 'story', ok); const nx = PLAN.find(p => p.n === n + 1);
        return end(`${ok} / ${N}`, [B(`Kapitel ${n} gelesen!`, `Розділ ${n} прочитано!`), nx ? B(`Es geht weiter: „${esc(nx.title)}“.${L[n + 1] ? '' : ' Dieses Kapitel kommt bald.'}`, `Далі: «${esc(nx.uk)}».${L[n + 1] ? '' : ' Цей розділ незабаром.'}`) : B('Das ist das Ende der Geschichte.', 'Це кінець історії.')], [...(L[n + 1] ? [[`#lesson-${n + 1}`, B(`Kapitel ${n + 1}`, `Розділ ${n + 1}`)]] : []), ...(l.talk ? [[`#lesson-${n}-talk`, B('Mit Claude sprechen', 'Поговорити з Claude')]] : []), ['#home', B('Zu den Kapiteln', 'До розділів')]]);
      }
      step(i, N); task(box, l.quiz[i], y => { if (y) ok++; i++; pos(key, { i, ok }); turn(); });
    };
    turn();
  };
}

/* ---------- розмова з персонажем: у епці через Claude API або в чаті Claude ---------- */
const PHRASES = [['Wie bitte?', 'Перепрошую?'], ['Noch einmal, bitte.', 'Ще раз, будь ласка.'], ['Langsamer, bitte.', 'Повільніше, будь ласка.'], ['Ich verstehe nicht.', 'Я не розумію.'], ['Hilfe!', 'Допоможи! Claude підкаже українською.'], ['Stopp!', 'Стоп! Кінець розмови і розбір помилок.']];
const CASE = 'https://serhiider.github.io/grimmstadt/story/';
const talkText = n => `Граймо в Grimmstadt, розділ ${n}. Прочитай ${CASE}case${String(n).padStart(2, '0')}.txt: там твоя роль і мої правила, дотримуйся їх. Якщо файл не відкривається, скажи мені.`;      // решта лежить у файлі справи
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const AKEY = 'grimmstadt-ai', TKEY = 'grimmstadt-talk';           // ключ і розмови лишаються на цьому пристрої
const AI = Object.assign({ k: '', model: 'claude-haiku-5-5', rate: .85, pause: 2, usd: 0 }, read(AKEY, {}));
const keepAI = () => write(AKEY, AI);
const PRICE = { 'claude-haiku-5-5': [.1, .5, .01, .125], 'claude-sonnet-5-5': [2, 10, .1, 2.5] };      // $ за мільйон: вхід, вихід, читання кешу, запис кешу
const aiErr = (st, m) => st === 401 ? 'Ключ не підійшов. Перевір його або створи новий.'
  : /credit|billing|balance/i.test(m) ? 'На рахунку API закінчилися гроші. Поповни його в Claude Console.'
  : st === 403 ? 'Anthropic не пустив із цим ключем. Перевір його дозволи в Claude Console.'
  : st === 429 ? 'Забагато запитів або вичерпано ліміт. Зачекай хвилину.' : st >= 500 ? 'Сервіс перевантажений. Спробуй ще раз за хвилину.'
  : st ? `Помилка ${st}: ${m}` : 'Немає зв’язку. Перевір інтернет.';
async function claude(system, messages, plain) {
  const body = { model: AI.model, max_tokens: 1500, messages, ...(system ? { system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }] } : {}), ...(plain ? {} : { output_config: { effort: 'low' } }) };
  let r; try { r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': AI.k, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify(body) }); } catch { throw aiErr(0, ''); }
  const j = await r.json().catch(() => ({})), m = j.error?.message || '';
  if (!r.ok) { if (r.status === 400 && !plain && /output_config|effort/i.test(m)) return claude(system, messages, true); throw aiErr(r.status, m); }
  const u = j.usage || {}, p = PRICE[AI.model]; if (p) { AI.usd += ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1] + (u.cache_read_input_tokens || 0) * p[2] + (u.cache_creation_input_tokens || 0) * p[3]) / 1e6; keepAI(); }
  const t = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join(' ').replace(/[*_#`]/g, '').trim();
  if (!t) throw 'Порожня відповідь. Спробуй ще раз.'; return t;
}
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
const CMD = [      // короткі прохання, які епка розуміє сама
  [/^(bitte )?(ein bisschen |etwas )?(langsamer|langsam)( bitte)?$/, 'slow'], [/^(bitte )?(ein bisschen |etwas )?schneller( bitte)?$/, 'fast'],
  [/^(bitte )?(noch ?(ein)?mal|wiederholen)( sie)?( das)?( bitte)?$|^wiederhol(e|en sie)? (das )?(bitte)?$/, 'again'],
  [/^(wie|was) bitte$|^einfacher( bitte)?$|^(das |ich )?(habe ich |habe das )?(verstehe? )?(das )?nicht( verstanden)?$|^ich verstehe( sie| das| dich)? nicht$|^das verstehe ich nicht$/, 'simple'],
  [/^(hilfe|допоможи|хільфе)( bitte)?$/, 'help'], [/^(stop|stopp|стоп)( bitte)?$/, 'stop']];
function talk(n) {
  const l = L[n]; if (!l.talk) return lesson(n);
  if (!syncHost || !AI.k) return talkSetup(n);
  let hist = read(TKEY, {})[n]; hist = Array.isArray(hist) ? hist.filter(h => h && typeof h.t === 'string' && /^[auhfq]$/.test(h.r)) : [];
  let caseText = null, mode = 'idle', rec = null, timer = null, dead = false, gen = 0, heard = '', tongue = 'de-DE', blank = 0, lock = null, utter = null, dog = null;
  const keep = () => { const a = read(TKEY, {}); a[n] = hist.slice(-60); write(TKEY, a); };
  paint(top(`#lesson-${n}`, 'Розмова') + `<div class="wrap dlg"><div class="who"><h2 class="bd" lang="de">${esc(l.talk.who)}</h2><p class="bu">${esc(l.talk.uk)}</p><button id="gear" aria-expanded="false">${B('Einstellungen', 'Налаштування')}</button></div>
    <div id="set" hidden></div><div class="task1">${both(l.talk.task)}</div><div id="log" aria-live="polite"></div></div>
    <div class="dock"><div class="chips" hidden>${[['help', 'Hilfe', 'Підказка'], ['uk', 'Auf Ukrainisch', 'Українською'], ['slow', 'Langsamer', 'Повільніше'], ['again', 'Noch einmal', 'Ще раз'], ['stop', 'Stopp', 'Кінець і розбір'], ['simple', 'Einfacher', 'Простіше']].map(c => `<button data-c="${c[0]}">${B(c[1], c[2])}</button>`).join('')}</div>
      <form id="say1" hidden><textarea id="tin" rows="1" lang="de" aria-label="Твоя відповідь" placeholder="Sprich oder schreib …" autocapitalize="off" autocomplete="off"></textarea><button id="send">${B('Senden', 'Надіслати')}</button></form>
      <button class="main" id="orb"></button></div>`);
  const log = $('#log'), orb = $('#orb'), tin = $('#tin');
  const bubble = h => {
    const d = document.createElement('div'); d.className = 'msg ' + h.r;
    if (h.r === 'a') d.innerHTML = `<p lang="de">${h.t.split(WORD).map((w, k) => k % 2 ? `<span class="g">${w}</span>` : esc(w)).join('')}</p><div class="mt"><button data-rp>${B('Anhören', 'Послухати')}</button><button data-tr>${B('Übersetzung', 'Переклад')}</button></div>`;
    else { const p = document.createElement('p'); p.textContent = h.t; d.append(p); }
    d._h = h; log.append(d); d.scrollIntoView({ block: 'nearest' }); return d;
  };
  hist.forEach(bubble);
  const add = (r, t) => { const h = { r, t }; hist.push(h); keep(); return bubble(h); };
  const fail = t => { const d = document.createElement('div'); d.className = 'msg x'; d.textContent = t; log.append(d); d.scrollIntoView({ block: 'nearest' }); };
  const set = m => {
    mode = m; orb.dataset.m = m; const on = m !== 'idle';
    $('.chips').hidden = !on; $('#say1').hidden = !on;
    orb.innerHTML = { idle: hist.length ? B('Weiter sprechen', 'Продовжити розмову') : B('Gespräch starten', 'Почати розмову'), think: B('Moment …', 'Думає…'), speak: B('Spricht … Tippe zum Unterbrechen', 'Говорить… Торкнись, щоб перервати'), listen: B('Ich höre zu … Tippe für eine Pause', 'Слухаю… Торкнись, щоб зробити паузу'), wait: Rec ? B('Mikrofon einschalten', 'Увімкнути мікрофон') : B('Schreib deine Antwort', 'Напиши відповідь') }[m];
  };
  const hush = () => { clearTimeout(timer); clearInterval(dog); gen++; if (rec) { const r = rec; rec = null; r.onend = r.onresult = r.onerror = null; try { r.abort(); } catch {} } synth?.cancel(); utter = null; };
  const speak = (t, then) => {
    hush(); const my = gen, cyr = (t.match(/[а-яіїєґ]/gi) || []).length > t.length / 4;
    if (!synth || cyr) return then();                     // українські пояснення лише показуємо
    set('speak'); const vs = synth.getVoices(), v = vs.find(v => /^de/i.test(v.lang));
    let over = false; const fin = () => { if (over || my !== gen || dead) return; over = true; clearInterval(dog); utter = null; then(); };
    utter = new SpeechSynthesisUtterance(t.replace(/[„“”"«»]/g, '')); utter.lang = 'de-DE'; utter.rate = AI.rate; utter.pitch = l.talk.pitch || 1; if (v) utter.voice = v;
    utter.onend = utter.onerror = fin; synth.speak(utter);
    const t0 = Date.now(), max = 4000 + t.length * 160 / AI.rate; let still = 0;      // іноді браузер не повідомляє, що договорив
    dog = setInterval(() => { still = synth.speaking || synth.pending ? 0 : still + 1; if (still > 4 || Date.now() - t0 > max) { if (Date.now() - t0 > max) synth.cancel(); fin(); } }, 400);
  };
  const listen = () => {
    hush(); if (dead) return; if (!Rec) { set('wait'); tin.focus({ preventScroll: true }); return; }
    const my = gen; set('listen'); if (tongue !== 'de-DE') orb.innerHTML = B('Ich höre Ukrainisch …', 'Слухаю українською…'); const r = rec = new Rec(); r.lang = tongue; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    const before = heard; let now1 = '';
    const arm = () => { clearTimeout(timer); timer = setTimeout(() => { const t = heard; hush(); answer(t); }, AI.pause * 1000); };
    if (heard) arm();
    r.onresult = e => { if (my !== gen) return; now1 = [...e.results].map(x => x[0].transcript).join(' ').trim(); heard = (before + ' ' + now1).trim(); tin.value = heard; blank = 0; clearTimeout(timer); };
    r.onerror = e => { if (my !== gen) return; if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { hush(); set('wait'); fail('Немає доступу до мікрофона. Дозволь його для цього сайту в налаштуваннях браузера або пиши відповіді.'); } else if (e.error === 'network' || e.error === 'language-not-supported' || e.error === 'audio-capture') { const uk = tongue !== 'de-DE'; tongue = 'de-DE'; hush(); set('wait'); fail(uk ? 'Телефон не зміг розпізнати українську. Напиши запитання в полі, українською теж можна.' : 'Розпізнавання мови зараз не працює. Можна писати відповіді.'); } };
    r.onend = () => { if (my !== gen || dead) return; rec = null; if (heard) { if (now1) { listen(); } return; } if (++blank > 2) { blank = 0; tongue = 'de-DE'; hush(); set('wait'); } else listen(); };
    try { r.start(); } catch { set('wait'); }
  };
  const msgs = extra => {
    const m = [{ role: 'user', content: 'Wir fangen an.' }];
    for (const h of hist) if (h.r === 'a' || h.r === 'u') { const role = h.r === 'a' ? 'assistant' : 'user', z = m.at(-1); if (z.role === role) z.content += '\n' + h.t; else m.push({ role, content: h.t }); }
    const cut = m.length > 41 ? [m[0], ...m.slice(m.length - 40 + (m.at(-40).role === 'assistant' ? 0 : 1))] : m;
    if (extra) { const z = cut.at(-1); if (z.role === 'user') z.content += '\n' + extra; else cut.push({ role: 'user', content: extra }); }
    return cut;
  };
  const system = async () => {
    if (!caseText) { let r; try { r = await fetch(`story/case${String(n).padStart(2, '0')}.txt`); } catch { throw 'Немає зв’язку. Перевір інтернет.'; } if (!r.ok) throw 'Не вдалося відкрити файл справи.'; caseText = (await r.text()).replace(/OTHER CHAPTERS[\s\S]*?\n\n/, ''); }
    const own = mine().map(id => show1(id)[0]).slice(0, 15);
    return caseText + `\nHOW THIS WORKS HERE\nYou are inside the learner's app. Your text is read aloud by a speech engine, so write only what the character says: no stage directions, no markdown, no emoji, no quotation marks around the whole line, at most 35 words. The learner's lines come from speech recognition and may contain misheard words: take the most likely meaning, and if a line makes no sense, ask again in character. Messages in square brackets are requests from the app, not spoken lines.${own.length ? `\nThe learner also saved these words; use them when they fit: ${own.join(', ')}.` : ''}`;
  };
  const ask = async (extra, kind, then) => {
    hush(); set('think'); const my = gen;
    try { const t = await claude(await system(), msgs(extra)); if (dead || my !== gen) return; add(kind, t); then(t); }
    catch (e) { if (dead || my !== gen) return; fail(typeof e === 'string' ? e : 'Щось пішло не так. Спробуй ще раз.'); set('wait'); }
  };
  const reply = extra => ask(extra, 'a', t => speak(t, listen));
  const last = () => hist.findLast(h => h.r === 'a')?.t;
  const cmd = c => {
    heard = ''; tin.value = ''; blank = 0; tongue = 'de-DE';
    if (c === 'uk') { tongue = 'uk-UA'; return listen(); }
    if (c === 'slow' || c === 'fast') { AI.rate = Math.round(Math.min(1.2, Math.max(.5, AI.rate + (c === 'slow' ? -.15 : .15))) * 100) / 100; keepAI(); drawSet(); const t = last(); return t ? speak(t, listen) : listen(); }
    if (c === 'again') { const t = last(); return t ? speak(t, listen) : listen(); }
    if (c === 'simple') return reply('[I did not understand. Say your last line again with simpler and fewer German words, in character.]');
    if (c === 'help') return ask('[Hilfe. Outside the role, in Ukrainian, at most 30 words: what did your last line mean, and how could I answer? Give one German example answer.]', 'h', listen);
    if (c === 'stop') { if (!hist.some(h => h.r === 'u')) { hush(); heard = ''; return set('idle'); } return ask('[Stopp. Leave the role. In Ukrainian: name my up to three most important mistakes in this conversation. For each one write what I said, the correct German sentence and one short reason. Ignore spelling, punctuation and likely speech recognition errors. If there were fewer mistakes, say so. Then one sentence on what went well. No more than 120 words, plain text.]', 'f', () => set('idle')); }
  };
  const answer = t => {
    t = t.trim(); heard = ''; tin.value = ''; blank = 0; if (!t) return listen();
    if (tongue !== 'de-DE' || (t.match(/[а-яіїєґ]/gi) || []).length > t.length / 2) {      // запитання українською – поза роллю
      tongue = 'de-DE'; add('q', t);
      return ask(`[The learner asks outside the role, in Ukrainian: "${t}". If they want to know how to say something, the first line of your reply is only the German sentence, simple and fitting this conversation, and the second line a very short explanation in Ukrainian. Otherwise answer in Ukrainian. At most 35 words. Do not continue the role-play in this reply.]`, 'h', a => { const de = a.split('\n')[0].trim(); /[а-яіїєґ]/i.test(de) ? listen() : speak(de, listen); });
    }
    const bare = t.toLowerCase().replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim(), c = CMD.find(x => x[0].test(bare));
    if (c) return cmd(c[1]); add('u', t); reply();
  };
  const drawSet = () => {
    const s = $('#set'); if (!s) return;
    s.innerHTML = `<label for="rt">${B('Tempo', 'Швидкість мовлення')} <b>${Math.round(AI.rate * 100)} %</b></label><input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="${AI.rate}">
      <label for="pz">${B('Pause, bevor ich antworte', 'Скільки чекати, поки ти думаєш')} <b>${AI.pause} s</b></label><input type="range" id="pz" min="1" max="6" step="0.5" value="${AI.pause}">
      <label for="md">${B('Modell', 'Модель')}</label><select id="md"><option value="claude-haiku-5-5">Haiku 5.5, найдешевша</option><option value="claude-sonnet-5-5">Sonnet 5.5, розумніша і дорожча</option></select>
      <p class="dim">Витрачено з цього пристрою приблизно $${AI.usd.toFixed(AI.usd < 1 ? 3 : 2)}. Точна сума в Claude Console.</p>
      <div class="two"><button class="main second" id="fresh">${B('Neues Gespräch', 'Нова розмова')}</button><button class="main second" id="nokey">${B('Schlüssel löschen', 'Видалити ключ')}</button></div>`;
    $('#md').value = AI.model; $('#rt').oninput = e => { AI.rate = +e.target.value; keepAI(); e.target.previousElementSibling.querySelector('b').textContent = Math.round(AI.rate * 100) + ' %'; }; $('#pz').oninput = e => { AI.pause = +e.target.value; keepAI(); e.target.previousElementSibling.querySelector('b').textContent = AI.pause + ' s'; };
    $('#md').onchange = e => { AI.model = e.target.value; keepAI(); };
    $('#fresh').onclick = () => { hush(); hist = []; heard = ''; tin.value = ''; keep(); log.innerHTML = ''; set('idle'); $('#gear').click(); };
    $('#nokey').onclick = () => { AI.k = ''; keepAI(); talk(n); };
  };
  drawSet();
  $('#gear').onclick = e => { const s = $('#set'); s.hidden = !s.hidden; e.currentTarget.setAttribute('aria-expanded', !s.hidden); if (!s.hidden) { drawSet(); scrollTo(0, 0); } };
  orb.onclick = () => {
    if (mode === 'idle') {
      if (synth) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }        // дозвіл на звук після дотику
      navigator.wakeLock?.request('screen').then(w => { if (dead) w.release(); else lock = w; }).catch(() => {});
      const t = last(), z = hist.at(-1); if (!t) reply(); else if (z.r === 'u') reply(); else speak(t, listen);
    } else if (mode === 'speak') listen(); else if (mode === 'listen') { hush(); set('wait'); } else if (mode === 'wait') listen();
  };
  $('.chips').onclick = e => { const b = e.target.closest('[data-c]'); if (b && mode !== 'think') cmd(b.dataset.c); };
  tin.onfocus = () => { if (mode === 'listen' || mode === 'speak') { const v = tin.value; hush(); set('wait'); tin.value = v; } };       // почав правити текст – мікрофон чекає
  tin.oninput = () => { heard = tin.value; };
  const submit = () => { if (mode === 'think' || !tin.value.trim()) return; const t = tin.value; hush(); tin.blur(); answer(t); };
  $('#say1').onsubmit = e => { e.preventDefault(); submit(); }; tin.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } };
  log.onclick = async e => {
    const m = e.target.closest('.msg'), w = e.target.closest('.g'); if (!m) return;
    if (w) { const key = w.textContent.toLowerCase(), o = [n, ...Object.keys(L).map(Number)].find(k => L[k].gloss[key]); hide(); w.classList.add('on'); return o ? wordTip(o, key, w.textContent) : note2('Dieses Wort kenne ich noch nicht. Tippe auf „Übersetzung“.', 'Цього слова в словнику немає. Натисни «Übersetzung».'); }
    if (e.target.closest('[data-rp]') && mode !== 'think') { const back = mode; speak(m._h.t, () => back === 'idle' ? set('idle') : back === 'wait' ? set('wait') : listen()); }
    const tr = e.target.closest('[data-tr]');
    if (tr) { let u = m.querySelector('.tru'); if (u) { u.hidden = !u.hidden; return; } tr.disabled = true; u = document.createElement('p'); u.className = 'tru'; u.textContent = m._h.uk || '…'; m.append(u); if (!m._h.uk) try { m._h.uk = await claude('', [{ role: 'user', content: `Translate this German line into natural Ukrainian. Reply with the translation only.\n\n${m._h.t}` }]); u.textContent = m._h.uk; keep(); } catch (x) { u.remove(); if (!dead) fail(String(x)); } tr.disabled = false; }
  };
  quitTalk = () => { dead = true; hush(); lock?.release().catch(() => {}); quitTalk = () => {}; };
  set('idle'); if (hist.length) scrollTo(0, document.body.scrollHeight);
}
function talkSetup(n) {
  const l = L[n], text = talkText(n);
  paint(top(`#lesson-${n}`, 'Розмова') + `<div class="wrap talkp" style="padding-top:28px"><h2 lang="de">${esc(l.talk.who)}</h2><p style="margin-top:12px">${both(l.talk.task)}</p>
    ${syncHost ? `<h3>${B('Hier in der App sprechen', 'Говорити прямо тут')}</h3><p class="dim">Потрібен власний ключ Claude API. Це окремий рахунок, підписка Claude його не покриває. Розмова на 10 хвилин з моделлю Haiku коштує приблизно цент.</p>
      <ol><li><a target="_blank" rel="noopener" href="https://platform.claude.com/settings/billing">Поповни рахунок</a> на $5 і постав місячний ліміт.</li><li><a target="_blank" rel="noopener" href="https://platform.claude.com/settings/keys">Створи ключ</a> і скопіюй його.</li><li>Встав ключ сюди. Він лишиться тільки на цьому пристрої. Нікому його не надсилай.</li></ol>
      <input id="akey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ключ Claude API" placeholder="sk-ant-…"><button class="main" id="aon">${B('Fertig', 'Готово')}</button><p id="aerr" role="alert"></p>` : '<p class="dim">Розмова прямо в епці працює у версії на GitHub.</p>'}
    <h3>${B('Oder im Claude-Chat', 'Або в чаті Claude')}</h3><p class="dim">Без ключа: відкриється чат Claude з готовим повідомленням. Надішли його й увімкни голос. Наступного разу в тому самому чаті скажи, наприклад, «Kapitel 2».</p>
    <a class="main second gob" id="gotalk" target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(text)}">${B('Claude öffnen', 'Відкрити Claude')}</a>
    <h3>${B('Nützliche Sätze', 'Фрази, що виручать')}</h3><ul class="mw">${PHRASES.map(([a, b]) => `<li><span>${both([a, b])}</span></li>`).join('')}</ul></div>`);
  $('#gotalk').addEventListener('click', () => { navigator.clipboard?.writeText(text).catch(() => {}); });
  if ($('#aon')) $('#aon').onclick = async () => {
    const k = $('#akey').value.trim(), er = $('#aerr'), b = $('#aon'); if (!/^sk-ant-[\w-]+$/.test(k)) { er.textContent = 'Це не схоже на ключ. Він починається з sk-ant-.'; return; }
    b.disabled = true; b.innerHTML = B('Moment …', 'Перевіряю…'); AI.k = k;
    try { await claude('', [{ role: 'user', content: 'Antworte nur mit: ja' }]); keepAI(); talk(n); } catch (x) { AI.k = ''; b.disabled = false; b.innerHTML = B('Fertig', 'Готово'); er.textContent = String(x); }
  };
}

/* ---------- слова з тексту і «Мої слова» ---------- */
const SENT = /[^.!?:…]+[.!?:…]+[“»]?/g;
const lemma = g => g.match(/\((?!der |die |das )([a-zäöüß]+)/)?.[1];        // «сиджу (sitzen)» -> sitzen
const look = (n, key) => {          // як показувати слово: велика літера лише в іменників, артикль із роду
  let caps = false, low = false, sent = null;
  for (const l of Object.values(L)) for (const [de, uk] of l.story) {
    const ss = de.match(SENT) || [de], us = uk.match(SENT) || [uk];
    ss.forEach((s, i) => { const t = s.split(WORD).filter((_, k) => k % 2); t.forEach((w, k) => {
      if (w.toLowerCase() !== key) return;
      if (w === key || key === 'zum') low = true; else if (k) caps = true;
      if (l.n === n && !sent) sent = [s.trim(), ss.length === us.length ? us[i].trim() : ''];
    }); });
  }
  const g = L[n].gloss[key], noun = !low && !/артикль/.test(g) && (caps || /рід|\((der|die|das) /.test(g));
  const r = noun && g.match(/(чол|жін|сер)\. рід/)?.[1], art = r ? { чол: 'der ', жін: 'die ', сер: 'das ' }[r] : '';
  return { de: art + (noun ? key[0].toUpperCase() + key.slice(1) : key), g, sent: sent || ['', ''] };
};
const inLesson = (key, g) => {      // слово вже є серед слів якогось уроку?
  const b = lemma(g);
  for (const l of Object.values(L)) { const i = l.words.findIndex(w => { const x = w[0].replace(/^(der|die|das|sich) /, '').toLowerCase(), pl = w[1].replace(/^die /, '').toLowerCase(); return x === key || x === b || (/^die /.test(w[1]) && pl === key); }); if (i >= 0) return [l.n, i]; }
};
const added = (key, g) => Object.keys(S.srs).find(id => { const m = id.match(/^(\d+)g(.+)$/); if (!m || S.srs[id][0] < 1 || !L[m[1]]?.gloss[m[2]]) return false; const b = lemma(g); return m[2] === key || (b && lemma(L[m[1]].gloss[m[2]]) === b); });
function wordTip(n, key, w) {
  const g = L[n].gloss[key] || '', [les, wi] = inLesson(key, g) || [], id = added(key, g), f = `${les}f${wi}`;
  const plus = x => `<button data-add="${x}">${B('Merken', 'У мої слова')}</button>`, minus = x => `<small>${B('In deiner Liste', 'У твоєму списку')}</small><button data-del="${x}">${B('Entfernen', 'Прибрати')}</button>`;
  const foot = /прізвище|^ім’я (?!,)/.test(g) && !/^ім’я, прізвище/.test(g) && !/тут ще/.test(g) ? '' : id ? minus(id) : S.srs[f]?.[0] > 0 ? minus(f) : les && les <= n ? `${plus(f)}<small>${B(`Wort aus Lektion ${les}`, `Слово з уроку ${les}`)}</small>` : `${plus(`${n}g${key}`)}${les ? `<small>${B(`Kommt auch in Lektion ${les}`, `Буде і в уроці ${les}`)}</small>` : ''}`;
  show(`<div><b lang="de">${esc(w)}</b>${esc(g)}</div>${foot ? `<div class="tf">${foot}</div>` : ''}`); clearTimeout(tipT); tipT = setTimeout(hide, 15000);
}
const drop = id => { S.srs[id] = [-1, today(), now()]; save(); };
tip.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'), d = e.target.closest('[data-del]');
  if (a) { S.srs[a.dataset.add] = [1, today() + 1, now()]; save(); note2('Gemerkt! Du findest das Wort in „Meine Wörter“.', 'Додано! Слово є в «Мої слова».'); }
  if (d) { drop(d.dataset.del); note2('Entfernt', 'Прибрано з карток'); }
});
function textCard(box, id, dir, cb) {
  const [, n, key] = id.match(/^(\d+)g(.+)$/), x = look(+n, key), short = x.g.replace(/\s*\([^)]*\)/g, '').split(';')[0];
  const gap = x.sent[0].split(WORD).map((w, k) => k % 2 && w.toLowerCase() === key ? '_____' : w).join('');
  box.innerHTML = `<div class="card"><div class="w" lang="${dir}">${esc(dir === 'de' ? x.de.replace(/^(der|die|das) /, '') : short)}</div><p class="ex" lang="de">${esc(dir === 'de' ? x.sent[0] : gap)}</p>
    <div class="hint">${dir === 'de' ? B('Was bedeutet das?', 'Що це означає?') : B('Wie heißt das auf Deutsch?', 'Як це німецькою?')}</div></div><button class="main" id="flip">${B('Zeigen', 'Показати')}</button>`;
  $('#flip').onclick = () => {
    box.innerHTML = `<div class="card"><div class="w" lang="de">${word([x.de])}</div><div class="tr">${esc(x.g)}</div><p class="ex"><span lang="de">${esc(x.sent[0])}</span>${x.sent[1] ? `<small>${esc(x.sent[1])}</small>` : ''}</p><button class="say" id="say">${B('Anhören', 'Послухати')}</button></div><div class="two"><button class="main second" id="no">${B('Weiß ich noch nicht', 'Ще не знаю')}</button><button class="main" id="yes">${B('Weiß ich', 'Знаю')}</button></div>`;
    $('#say').onclick = () => say(x.de + '. ' + x.sent[0]); $('#no').onclick = () => cb(false); $('#yes').onclick = () => cb(true); $('#yes').focus({ preventScroll: true });
  };
  $('#flip').focus({ preventScroll: true });
}
const mine = () => Object.keys(S.srs).filter(id => /^\d+[gf]/.test(id) && S.srs[id][0] > 0 && item(id)).sort((a, b) => (S.srs[b][2] || 0) - (S.srs[a][2] || 0));
const show1 = id => { const m = id.match(/^(\d+)([gf])(.+)$/); if (m[2] === 'g') { const x = look(+m[1], m[3]); return [x.de, x.g]; } const w = item(id); return [w[0] + (prep(w) ? ' ' + prep(w) : ''), w[2]]; };
function practice() {               // потренувати обрані слова; на розклад повторень не впливає
  const q = mix(mine()), N = q.length; if (!N) return mywords();
  const box = frame('#words', 'Повторення'), missed = new Set(); let ok = 0;
  const turn = () => {
    if (!q.length) return end(`${N - missed.size} / ${N}`, [B('Geschafft!', 'Готово!'), B('So viele Wörter wusstest du sofort.', 'Стільки слів ти згадав одразу.')], [['#words', B('Meine Wörter', 'Мої слова')], ['#home', B('Zu den Kapiteln', 'До розділів')]]);
    step(ok, N); const id = q.shift(), dir = Math.random() < .5 ? 'de' : 'uk', cb = y => { if (y) ok++; else { missed.add(id); q.splice(Math.min(3, q.length), 0, id); } turn(); };
    /^\d+g/.test(id) ? textCard(box, id, dir, cb) : card(box, item(id), dir, cb);
  };
  turn();
}
function mywords() {
  const act = Object.keys(S.srs).filter(id => S.srs[id][0] > 0 && item(id)), t = today();
  const when = x => { const id = x.replace(/^(\d+)f/, '$1w'); if (!(S.srs[id]?.[0] > 0)) return ''; const d = S.srs[id][1] - t; return d <= 0 ? B('heute', 'сьогодні') : d === 1 ? B('morgen', 'завтра') : B(`in ${d} Tagen`, `через ${d} ${plural(d, 'день', 'дні', 'днів')}`); };
  const row = (de, uk, id, del, add) => `<li><span><b lang="de">${esc(de)}</b><small>${esc(uk)}</small></span><em>${when(id)}</em>${del ? `<button data-rm="${id}" aria-label="Прибрати ${esc(de)}">${B('Entfernen', 'Прибрати')}</button>` : add ? `<button data-pl="${add}" aria-label="Додати ${esc(de)} до моїх слів">${B('Merken', 'У мої')}</button>` : ''}</li>`;
  const own = mine(), les = Object.values(L).map(l => [l, act.filter(id => id.startsWith(l.n + 'w')).sort((a, b) => a.slice(2) - b.slice(2))]).filter(x => x[1].length), d = due().length;
  paint(top('#home', 'Розділи') + `<div class="wrap" style="padding-top:28px"><h2 class="uih">${B('Meine Wörter', 'Мої слова')}</h2><div class="lead">${both(['Rechts siehst du, wann du das Wort wiederholst.', 'Праворуч видно, коли ти повторюватимеш слово.'])}</div>
    ${d ? `<button class="main" data-go="#review">${B(`${d} ${d === 1 ? 'Karte' : 'Karten'} wiederholen`, `Повторити ${d} ${plural(d, 'картку', 'картки', 'карток')}`)}</button>` : ''}
    <h3>${B(`Meine Auswahl${own.length ? `: ${own.length}` : ''}`, 'Обрані слова')}</h3>${own.length ? `<button class="main second" id="prac">${B('Diese Wörter üben', 'Потренувати ці слова')}</button><ul class="mw">${own.map(id => row(...show1(id), id, true)).join('')}</ul>` : `<p>${both(['Noch leer. Tippe in einer Geschichte auf ein Wort und dann auf „Merken“.', 'Поки порожньо. Торкнися слова в історії, а потім «Merken».'])}</p>`}
    <h3>${B('Aus den Lektionen', 'Слова з уроків')}</h3>${les.length ? les.map(([l, ids]) => `<details class="md"><summary><span>${B(`Lektion ${l.n}`, `Урок ${l.n}`)}</span><span class="pc">${ids.length} / ${l.words.length}</span></summary><ul class="mw">${ids.map(id => { const w = item(id); const f = id.replace('w', 'f'); return row(w[0] + (prep(w) ? ' ' + prep(w) : ''), w[2], id, false, S.srs[f]?.[0] > 0 ? '' : f); }).join('')}</ul></details>`).join('') : `<p>${both(['Sie kommen nach dem Schritt „Wörter: testen“.', 'З’являться після кроку «Слова: перевірка».'])}</p>`}</div>`);
  if ($('#prac')) $('#prac').onclick = practice;
  $$('[data-pl]').forEach(b => b.onclick = () => { S.srs[b.dataset.pl] = [1, today(), now()]; save(); const y = scrollY, o = $$('.md').map(d => d.open); mywords(); $$('.md').forEach((d, i) => d.open = o[i]); scrollTo(0, y); note2('Gemerkt!', 'Додано до твоїх слів'); });
  $$('[data-rm]').forEach(b => b.onclick = () => { const y = scrollY; drop(b.dataset.rm); mywords(); scrollTo(0, y); note2('Entfernt', 'Прибрано з карток'); });
}

/* ---------- повторення ---------- */
function review() {
  const q = mix(due()).slice(0, 30), N = q.length; let i = 0, ok = 0;
  if (!N) return end('', [B('Für heute ist alles fertig!', 'На сьогодні все!'), B('Neue Karten kommen morgen oder nach einer neuen Lektion.', 'Нові картки прийдуть завтра або після нового уроку.')], [['#home', B('Zu den Kapiteln', 'До розділів')]]);
  const box = frame('#home', 'Повторення');
  const turn = () => {
    if (i === N) { const r = due().length; return end(`${ok} / ${N}`, [B('Wiederholung fertig!', 'Повторення завершено!'), B('Was du weißt, kommt später wieder. Was du vergessen hast, kommt morgen.', 'Що знаєш, повернеться пізніше. Що забув, прийде завтра.')], r ? [['#review', B(`Noch ${r}`, `Ще ${r}`)], ['#home', B('Zu den Kapiteln', 'До розділів')]] : [['#home', B('Zu den Kapiteln', 'До розділів')]]); }
    step(i, N); const id = q[i], x = item(id), cb = y => { if (y) ok++; rate(id, y); i++; turn(); };
    /^\d+g/.test(id) ? textCard(box, id, S.srs[id][0] % 2 ? 'uk' : 'de', cb) : id.includes('v') ? conj(box, x, cb, vtask(+id.split('v')[0])) : id.includes('p') ? trans(box, x, cb) : Array.isArray(x) ? card(box, x, S.srs[id][0] % 2 ? 'uk' : 'de', cb) : task(box, x, cb);
  };
  turn();
}

/* ---------- прогрес ---------- */
function progress() {
  const ids = Object.keys(S.srs).filter(i => S.srs[i][0] > 0 && item(i)), w = ids.filter(i => /^\d+[wg]/.test(i));
  const strong = w.filter(i => S.srs[i][0] >= 4).length;
  paint(top('#home', 'Розділи') + `<div class="wrap set" style="padding-top:28px"><h2 class="uih">${B('Mein Fortschritt', 'Мій прогрес')}</h2>
    <ul class="mw st"><li><span>${B('Wörter, die du lernst', 'Слів у роботі')}</span><strong>${w.length}</strong></li><li><span>${B('Wörter, die du gut kennst', 'Міцно запам’ятав')}</span><strong>${strong}</strong></li><li><span>${B('Sätze zum Wiederholen', 'Речень на повторенні')}</span><strong>${ids.filter(i => /^\d+p/.test(i)).length}</strong></li></ul>
    ${canSave ? '' : '<p><b>Браузер не дозволяє зберігати прогрес.</b> Можливо, відкрито приватне вікно.</p>'}
    <h3>${B('Synchronisierung', 'Синхронізація')}</h3><div id="sync"></div>
    <h3>${B('Kopie speichern', 'Зберегти копію')}</h3><p class="dim">Запасний варіант: скопіюй код і збережи його в нотатках.</p>
    <textarea id="out" readonly aria-label="Код прогресу"></textarea><button class="main" id="copy">${B('Code kopieren', 'Скопіювати код')}</button>
    <h3>${B('Kopie laden', 'Відновити з копії')}</h3><p class="dim">Код замінить прогрес, який є зараз${Y ? ', на всіх пристроях' : ''}.</p><textarea id="inp" aria-label="Встав код"></textarea><button class="main second" id="load">${B('Laden', 'Відновити')}</button>
    <h3>${B('Neu anfangen', 'Почати спочатку')}</h3>${Y ? '<p class="dim">Стирає прогрес на всіх пристроях.</p>' : ''}<button class="main second" id="wipe">${B('Fortschritt löschen', 'Стерти прогрес')}</button></div>`);
  drawSync();
  $('#out').value = JSON.stringify(S);
  $('#copy').onclick = async () => { try { await navigator.clipboard.writeText($('#out').value); note2('Kopiert', 'Скопійовано'); } catch { $('#out').select(); note('Код виділено, скопіюй його вручну.'); } };
  $('#load').onclick = () => {
    try { const o = JSON.parse($('#inp').value); if (o?.v !== 1) throw 0; S = clean(o); S.r = Date.now(); for (const k in P) pos(k, null); save(); progress(); note2('Fortschritt geladen', 'Прогрес відновлено'); }
    catch { note('Код не підходить. Перевір, чи скопійовано його повністю.'); }
  };
  let sure = false; $('#wipe').onclick = e => { if (!sure) { sure = true; $('#wipe').innerHTML = B('Wirklich löschen? Drück noch einmal', 'Точно стерти? Натисни ще раз'); return; } S = clean(null); S.r = Date.now(); for (const k in P) pos(k, null); save(); progress(); note2('Fortschritt gelöscht', 'Прогрес стерто'); };
}

/* ---------- таблиця відмінювань ---------- */
const ROWS = ['Nominativ|wer? хто?', 'Akkusativ|wen? кого?', 'Dativ|wem? кому?', 'Genitiv|wessen? чий?'];
const grid = (head, rows, cells) => { if (rows === ROWS) { const o = [0, 3, 2, 1]; rows = o.map(i => ROWS[i]); cells = o.map(i => cells[i]); }      // порядок: Nom., Gen., Dat., Akk.
  return `<table><thead><tr><th></th>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${cells.map((r, i) => {
  const [a, b] = rows[i].split('|'); return `<tr><th scope="row"><b lang="de">${a}</b>${b ? `<small>${b}</small>` : ''}</th>${r.split(' ').map((c, k) => `<td lang="de">${i && c !== '–' && c !== cells[0].split(' ')[k] ? `<mark>${c}</mark>` : c}</td>`).join('')}</tr>`; }).join('')}</tbody></table>`; };
const RODY = ['mask.<br>чол.', 'fem.<br>жін.', 'neutr.<br>сер.', 'Plural<br>мн.'];
const STRONG = ['essen|isst|їсти', 'fressen|frisst|жерти, їсти (про тварин)', 'geben|gibt|давати', 'treffen|trifft|зустрічати', 'vergessen|vergisst|забувати', 'werfen|wirft|кидати', 'sterben|stirbt|помирати', 'brechen|bricht|ламати', 'werden|wird|ставати', 'sehen|sieht|бачити', 'stehlen|stiehlt|красти', 'geschehen|geschieht|ставатися (es geschieht)', 'fallen|fällt|падати', 'gefallen|gefällt|подобатися', 'fangen|fängt|ловити', 'halten|hält|тримати', 'lassen|lässt|лишати, дозволяти', 'wachsen|wächst|рости', 'laufen|läuft|бігти, іти'];
const tablesHtml = () => {
  const verbs = Object.values(L).flatMap(l => l.words).filter(w => w[5]);
  const vs = c => verbs.filter(w => w[5].endsWith(c)).map(w => `<li><span lang="de"><b>${esc(w[0])}</b> ${esc(prep(w))}</span><small>${esc(w[2])}</small></li>`).join('');
  const parts = [
    [['Artikel', 'Артиклі'], `<h3>${B('Bestimmt: der, die, das', 'Означений')}</h3>${grid(RODY, ROWS, ['der die das die', 'den die das die', 'dem der dem den', 'des der des der'])}
      <h3>${B('Unbestimmt: ein', 'Неозначений')}</h3>${grid(RODY, ROWS, ['ein eine ein –', 'einen eine ein –', 'einem einer einem –', 'eines einer eines –'])}
      <h3>mein, kein</h3>${grid(RODY, ROWS, ['mein meine mein meine', 'meinen meine mein meine', 'meinem meiner meinem meinen', 'meines meiner meines meiner'])}
      <p>Так само <i>kein, dein, sein, ihr, unser, euer, Ihr</i>.</p>
      <h3>Коли змінюється сам іменник</h3>
      <p>Dativ множини додає <b>-n</b>: <i>die Kinder, mit den Kinder<b>n</b></i>. Не додає, якщо множина вже на -n або на -s.</p>
      <p>Genitiv чоловічого й середнього роду додає <b>-s</b> або <b>-es</b>: <i>das Ende des Märchen<b>s</b></i>.</p>
      <p>Деякі слова чоловічого роду мають <b>-n</b> або <b>-en</b> всюди, крім Nominativ: <i>der Mensch, den Mensch<b>en</b></i>; <i>der Junge, den Junge<b>n</b></i>; <i>der Nachbar, den Nachbar<b>n</b></i>.</p>`],
    [['Pronomen', 'Займенники'], grid(['Nom.', 'Dat.', 'Akk.'], ['я', 'ти', 'він', 'вона', 'воно', 'ми', 'ви', 'вони', 'Ви', 'хто', 'що'], ['ich mir mich', 'du dir dich', 'er ihm ihn', 'sie ihr sie', 'es ihm es', 'wir uns uns', 'ihr euch euch', 'sie ihnen sie', 'Sie Ihnen Sie', 'wer wem wen', 'was – was']).replace(/<\/?mark>/g, '')],
    [['Präpositionen', 'Прийменники'], `<h3>${B('Immer Akkusativ', 'Завжди Akkusativ')}</h3><p class="de">durch, für, gegen, ohne, um</p><h3>${B('Immer Dativ', 'Завжди Dativ')}</h3><p class="de">aus, außer, bei, mit, nach, seit, von, zu</p>
      <h3>${B('Wohin? Akkusativ. Wo? Dativ', 'Куди? Akkusativ. Де? Dativ')}</h3><p class="de">in, an, auf, unter, über, vor, hinter, neben, zwischen</p>
      <p><i>Ich gehe in <b>den</b> Wald.</i> Куди? <i>Ich bin in <b>dem</b> Wald (im Wald).</i> Де?</p>
      <h3>Genitiv</h3><p class="de">während, wegen, trotz, statt</p>
      <h3>${B('Kurzformen', 'Скорочення')}</h3><p><i>im</i> = in dem, <i>am</i> = an dem, <i>beim</i> = bei dem, <i>vom</i> = von dem, <i>zum</i> = zu dem, <i>zur</i> = zu der, <i>ins</i> = in das, <i>ans</i> = an das</p>`],
    [['Adjektive', 'Прикметники'], `<p>Закінчення залежить від того, що стоїть перед прикметником.</p>
      <h3>${B('Nach der, die, das', 'Після der, die, das')}</h3><p class="de">der alte Mann</p>${grid(RODY, ROWS, ['-e -e -e -en', '-en -e -e -en', '-en -en -en -en', '-en -en -en -en'])}
      <h3>${B('Nach ein, kein, mein', 'Після ein, kein, mein')}</h3><p class="de">ein alter Mann</p>${grid(RODY, ROWS, ['-er -e -es -en', '-en -e -es -en', '-en -en -en -en', '-en -en -en -en'])}
      <h3>${B('Ohne Artikel', 'Без артикля')}</h3><p class="de">alter Wein</p>${grid(RODY, ROWS, ['-er -e -es -e', '-en -e -es -e', '-em -er -em -en', '-en -er -en -er'])}`],
    [['Verben konjugieren', 'Відмінювання дієслів'], `<h3>${B('Regelmäßige Verben', 'Звичайні дієслова')}</h3><p>Корінь + закінчення: <i>ich -e, du -st, er -t, wir -en, ihr -t, sie -en</i>. Після <b>-t</b> і <b>-d</b> додається e: <i>du wartest</i>.</p>
      ${Object.values(L).map(l => `<h3>${B(esc(l.verbs.titleDe), esc(l.verbs.title))}</h3>${conjTable(l.verbs.list)}`).join('')}
      <h3>${B('Mehr starke Verben aus Märchen', 'Інші сильні дієслова з казок')}</h3><p>Форма для <i>er</i>. Для <i>du</i> та сама голосна.</p>
      <ul class="vs">${STRONG.map(s => { const [a, b, c] = s.split('|'); return `<li><span lang="de"><b>${a}</b> – er ${b}</span><small>${c}</small></li>`; }).join('')}</ul>`],
    [['Verb + Kasus', 'Дієслово + відмінок'], `<p>Усе, що вже було в уроках. Список росте разом із ними.</p><h3>Akkusativ</h3><ul class="vs">${vs('Akkusativ')}</ul><h3>Dativ</h3><ul class="vs">${vs('Dativ')}</ul>`]
  ];
  return `<div class="jump">${parts.map((p, i) => `<button data-j="${i}">${B(...p[0])}</button>`).join('')}</div>${parts.map((p, i) => `<section data-s${i}><h2>${B(...p[0])}</h2>${p[1]}</section>`).join('')}`;
};
const tables = () => { paint(top('#home', 'Розділи') + `<div class="wrap gram tabs">${tablesHtml()}</div>`); $('#tb').remove(); };
document.addEventListener('click', e => {
  const j = e.target.closest('[data-j]'), d = $('#tab');
  if (j) return j.closest('.tabs').querySelector(`[data-s${j.dataset.j}]`).scrollIntoView({ block: 'start' });
  if (e.target.closest('#tb')) {       // поверх екрана, щоб не загубити вправу
    menu(false);
    d.innerHTML = `<header><span class="ttl">${B('Grammatiktabellen', 'Таблиця відмінювань')}</span><button id="tc">${B('Schließen', 'Закрити')}</button></header><div class="wrap gram tabs">${tablesHtml()}</div>`;
    d.showModal(); d.scrollTop = 0;
  } else if (e.target.closest('#tc') || e.target === d) d.close();
});

/* ---------- маршрути ---------- */
function route() {
  const h = location.hash.slice(1), m = h.match(/^lesson-(\d+)(?:-(words|test|verbs|grammar|translate|story|talk))?$/);
  if (m && L[m[1]]) return ({ words, test: n => words(n, true), verbs, grammar, translate, story, talk }[m[2]] || lesson)(+m[1]);
  ({ review, progress, tables, words: mywords }[h] || home)();
}
app.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
let scT; addEventListener('scroll', () => { clearTimeout(scT); scT = setTimeout(() => { const m = location.hash.match(/^#lesson-(\d+)-story$/); if (m && $('.story')) pos(`${m[1]}-story`, Math.round(scrollY)); }, 200); }, { passive: true });
addEventListener('hashchange', route);
route();
sync();
if (/^https?:$/.test(location.protocol) && 'serviceWorker' in navigator && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
