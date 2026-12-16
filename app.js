{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), tip = $('#tip');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PLAN = window.PLAN, L = window.LESSONS;

/* ---------- збереження ---------- */
const KEY = 'grimmstadt-v1';
const clean = o => {           // приймаємо лише відомі поля потрібного типу
  const r = { v: 1, r: Number.isFinite(o?.r) ? o.r : 0, done: {}, srs: {} };   // r – коли востаннє стерто чи відновлено
  for (const [k, v] of Object.entries(o?.done || {})) if (/^\d+-(words|verbs|grammar|translate|story)$/.test(k) && Number.isFinite(v)) r.done[k] = v;
  for (const [k, v] of Object.entries(o?.srs || {})) if (/^\d+([wvp]\d+|g[a-zäöüß]+)$/.test(k) && Array.isArray(v) && (v.length === 2 || v.length === 3) && v.every(Number.isFinite)) r.srs[k] = v;
  return r;
};
let S = clean(null), canSave = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { canSave = false; }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; } };
const save = () => { store(); later(); };

/* ---------- повторення: номер сходинки -> через скільки днів ---------- */
const GAP = [0, 1, 3, 7, 16, 35, 90];
const now = () => Math.floor(Date.now() / 1000);
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const rate = (id, ok) => {
  const b = ok ? Math.min(Math.max(S.srs[id]?.[0] || 0, 0) + 1, GAP.length - 1) : 1;
  S.srs[id] = [b, today() + GAP[b], now()]; save();
};
const item = id => {           // "1ggestern" – слово, додане з тексту розділу 1; "1w3" – слово, "1v3" – дієслово, "1p3" – речення на переклад, де була помилка
  const [, n, k, i] = id.match(/^(\d+)([wvpg])(.+)$/);
  if (k === 'g') return L[n]?.gloss[i];
  return k === 'w' ? L[n]?.words[i] : k === 'v' ? L[n]?.verbs.list[i] : L[n]?.translate[i];
};
const due = () => Object.keys(S.srs).filter(id => S.srs[id][0] > 0 && S.srs[id][1] <= today() && item(id));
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
      <input id="key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ключ GitHub" placeholder="ghp_…"><button class="main" id="on">Увімкнути синхронізацію</button><p id="serr" role="alert"></p>`;
    $('#on').onclick = async () => {
      const t = $('#key').value.trim(), er = $('#serr');
      if (!/^(ghp_|github_pat_)\w+$/.test(t)) { er.textContent = 'Це не схоже на ключ GitHub. Він починається з ghp_.'; return; }
      $('#on').disabled = true; $('#on').textContent = 'З’єдную…'; Y = { t, g: '', at: 0, err: '' };
      const ok = await sync();
      if (ok) { progress(); note('Синхронізацію ввімкнено.'); }
      else { const m = Y?.err || 'Не вдалося.'; clearTimeout(lateT); Y = null; keepY(); b.innerHTML = ''; drawSync(); $('#serr').textContent = m.replace('Вимкни синхронізацію і встав новий ключ.', 'Створи новий.').replace('Прогрес збережено тут і відправиться пізніше.', 'Спробуй ще раз.'); }
    };
    return;
  }
  if (!Y.at && !Y.err) return;
  const d = new Date(Y.at), when = d.toDateString() === new Date().toDateString() ? 'сьогодні' : d.toLocaleDateString('uk');
  b.innerHTML = `<p><b>Увімкнено.</b> ${Y.at ? `Остання: ${when} о ${d.toLocaleTimeString('uk', { hour: '2-digit', minute: '2-digit' })}.` : ''}</p>${Y.err ? `<p class="bad">${esc(Y.err)}</p>` : ''}
    <div class="two"><button class="main second" id="off">Вимкнути тут</button><button class="main" id="now">Синхронізувати</button></div>`;
  $('#now').onclick = async e => { e.target.disabled = true; e.target.textContent = 'Хвилинку…'; if (await sync()) { progress(); note('Синхронізовано.'); } };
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

/* ---------- спільні шматки ---------- */
const top = (back, label, right = '') => `<header><a href="${back}">← ${label}</a><span id="cnt">${right}</span><button id="tb">Таблиця</button><button id="mb" aria-expanded="false" aria-controls="menu">Меню</button></header><nav id="menu" aria-label="Меню" hidden></nav>`;
const paint = h => { hide(); if ($('#tab').open) $('#tab').close(); synth?.cancel(); app.innerHTML = h; scrollTo(0, 0); };
const go = h => { if (location.hash === h) route(); else location.hash = h; };
const STEPS = [['words', 'Слова'], ['verbs', 'Дієслова'], ['grammar', 'Граматика'], ['translate', 'Переклад'], ['story', 'Розділ']];
const doneN = n => STEPS.filter(s => `${n}-${s[0]}` in S.done).length;
const finish = (n, s, v = 1) => { const k = `${n}-${s}`; S.done[k] = Math.max(S.done[k] || 0, v); save(); };

/* ---------- список розділів і меню ---------- */
const PARTS = [['words', 'Слова: знайомство'], ['test', 'Слова: перевірка'], ['verbs', 'Дієслова'], ['grammar', 'Граматика'], ['translate', 'Переклад'], ['story', 'Розділ історії'], ['talk', 'Розмова з Claude']];
const mark = (n, k) => {
  const v = S.done[`${n}-${k === 'test' ? 'words' : k}`], l = L[n];
  if (k === 'words' || k === 'talk') return '';
  if (k === 'test') { const u = unseen(n).length; return u === l.words.length ? '' : u ? `ще ${u}` : 'готово'; }
  return v === undefined ? '' : k === 'translate' ? `${v} з ${l.translate.length}` : k === 'story' ? `${v} з ${l.quiz.length}` : 'готово';
};
const chapters = open => PLAN.map(p => {
  const b = `<b>${p.n}</b><span><strong lang="de">${esc(p.title)}</strong><small>${esc(p.topic)}</small></span>`;
  return (p.part ? `<li class="part">${esc(p.part)}</li>` : '') + (L[p.n] ? `<li><details ${p.n === open ? 'open' : ''}><summary>${b}<span class="pc">${doneN(p.n) === STEPS.length ? 'пройдено' : `${doneN(p.n)} з ${STEPS.length}`}</span></summary>
    <ul>${PARTS.map(([k, t]) => { const h = `#lesson-${p.n}-${k}`; return `<li><a href="${h}" ${location.hash === h ? 'aria-current="page"' : ''}>${t}<em>${mark(p.n, k)}</em></a></li>`; }).join('')}</ul></details></li>`
    : `<li><div>${b}<span class="pc">незабаром</span></div></li>`);
}).join('');
const menu = on => {
  const m = $('#menu'), b = $('#mb'); if (!m) return;
  if (on) {
    const d = due().length, n = +(location.hash.match(/lesson-(\d+)/)?.[1] || 0);
    m.innerHTML = `<a class="ml" href="#home">Головна</a>${d ? `<a class="ml" href="#review">Повторити <em>${d}</em></a>` : ''}<a class="ml" href="#words">Мої слова</a><a class="ml" href="#tables">Таблиця відмінювань</a><a class="ml" href="#progress">Мій прогрес</a><ol class="chapters">${chapters(n)}</ol>`;
  }
  m.hidden = !on; b.setAttribute('aria-expanded', on); b.textContent = on ? 'Закрити' : 'Меню';
};
document.addEventListener('click', e => {
  if (e.target.closest('#mb')) return menu($('#menu').hidden);
  const a = e.target.closest('#menu a');
  if (a) { if (a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } return; }
  if ($('#menu') && !$('#menu').hidden && !e.target.closest('#menu')) menu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu') && !$('#menu').hidden) { menu(false); $('#mb').focus(); } });

/* ---------- головна ---------- */
function home() {
  const d = due().length, ready = PLAN.filter(p => L[p.n]);
  const cur = ready.find(p => doneN(p.n) < STEPS.length), fresh = !Object.keys(S.done).length;
  paint(`<div class="poster"></div><div class="wrap">
    <div class="intro"><h1>Nacht über Grimmstadt</h1>
    <p class="dim">У місті, де живуть герої казок, хтось краде кінці історій. Разом із кінцями зникають люди. Детектив Еміль Фальк бере справу, а ти допомагаєш йому німецькою.</p></div>
    <div class="acts">
      ${d ? `<button class="main" data-go="#review">Повторити ${d} ${plural(d, 'картку', 'картки', 'карток')}</button>` : ''}
      ${cur ? `<button class="main ${d ? 'second' : ''}" data-go="#lesson-${cur.n}">${fresh ? 'Почати справу' : `Продовжити розділ ${cur.n}`}</button>` : d ? '' : '<p>Усі готові розділи пройдено. Повертайся завтра повторити слова.</p>'}
    </div>
    <ol class="chapters">${chapters(cur?.n)}</ol>
    <button class="main second" data-go="#words" style="margin:20px 0 0">Мої слова</button>
    <button class="main second" data-go="#tables" style="margin:10px 0">Таблиця відмінювань</button>
    <button class="main second" data-go="#progress">Мій прогрес і резервна копія</button></div>`);
  $('.poster').append($('#poster').content.cloneNode(true));
}

/* ---------- урок ---------- */
const unseen = n => L[n].words.map((_, k) => k).filter(k => !S.srs[`${n}w${k}`]);
function lesson(n) {
  const l = L[n], next = STEPS.find(s => !(`${n}-${s[0]}` in S.done))?.[0];
  const sub = { words: `${l.words.length} ${plural(l.words.length, 'слово', 'слова', 'слів')} із прикладами`, verbs: l.verbs.title, grammar: l.topic, translate: `${l.translate.length} речень з української на німецьку`, story: 'Читання і 4 запитання' };
  paint(top('#home', 'Розділи') + `<div class="wrap" style="padding-top:28px">
    <p class="dim" style="margin:0 0 4px">Розділ ${n}</p><h2 lang="de">${esc(l.title)}</h2><p class="dim" style="margin-top:8px">${esc(l.uk)}</p>
    <ul class="steps">${STEPS.map(([k, t]) => {
      const v = S.done[`${n}-${k}`];
      const r = v === undefined ? '' : k === 'translate' ? `${v} з ${l.translate.length}` : k === 'story' ? `${v} з ${l.quiz.length}` : k === 'words' && unseen(n).length ? `ще ${unseen(n).length} нових` : 'готово';
      return `<li><a href="#lesson-${n}-${k}" class="${k === next ? 'next' : ''}"><strong>${t}</strong><small>${esc(sub[k])}</small><em>${r}</em></a></li>`;
    }).join('')}</ul>
    ${l.talk ? `<a class="talk" href="#lesson-${n}-talk"><strong>Розмова з Claude</strong><small>Додатково: поговори німецькою, твій співрозмовник – ${esc(l.talk.uk)}</small></a>` : ''}
    <p class="dim">Весь урок займає близько пів години. Кроки можна розбити на кілька днів.</p></div>`);
}

/* ---------- картка слова ---------- */
const word = w => { const m = w[0].match(/^(der|die|das) (.+)/); return m ? `<span class="${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(w[0]); };
const prep = w => (w[5] || '').split('+')[0].trim();
const bare = w => w[3].replace(/[[\]]/g, '');
const voice = w => `${w[0]} ${prep(w)}. ${bare(w)}`;
const gapTask = w => {            // речення з пропуском замість слова
  const gap = w[3].match(/\[(.+?)\]/)[1], noun = /^(der|die|das) /.test(w[0]), tail = gap.split(' ').at(-1);
  const h = !noun ? (w[1] ? ['дієслово', /^sich /.test(w[0]) && 'sich у потрібній формі', prep(w) && 'прийменник', /^[dD](er|ie|as|en|em)$/.test(tail) ? 'артикль' : /^ein/.test(tail) ? 'неозначений артикль' : tail === 'mir' ? 'займенник' : ''].filter(Boolean).join(' + ') : '')
    : /^k?ein/i.test(gap) ? (/^k/i.test(gap) ? 'іменник із kein' : 'іменник із неозначеним артиклем') : /^mein/i.test(gap) ? 'іменник із mein' : 'іменник з означеним артиклем';
  return { t: 'f', top: w[2], ask: h ? `Впиши німецькою: ${h}` : 'Впиши німецькою', q: w[3].replace(/\[.+?\]/, '___'), sub: w[4], a: [gap], noun, voice: bare(w),
    e: w[0] + (w[5] ? ` ${w[5]}` : '') + (w[1] ? `, ${w[1]}` : '') };
};
const back = w => `<div class="w" lang="de">${word(w)}</div>${w[1] ? `<div class="pl" lang="de">${esc(w[1])}</div>` : ''}${w[5] ? `<div class="gov" lang="de">${esc(w[5])}</div>` : ''}<div class="tr">${esc(w[2])}</div>
  <p class="ex"><span lang="de">${esc(bare(w))}</span><small>${esc(w[4])}</small></p><button class="say" id="say">Послухати</button>`;
function card(box, w, dir, cb) {     // dir: 'de' – питаємо німецьке, 'uk' – українське
  const noun = /^(der|die|das) /.test(w[0]);
  box.innerHTML = `<div class="card"><div class="w" lang="${dir}">${dir === 'de' ? esc(w[0].replace(/^(der|die|das) /, '')) : esc(w[2])}</div>
    <div class="hint">${dir === 'de' ? (noun ? 'Який артикль і що це означає?' : prep(w) ? 'Що це означає і який тут прийменник?' : w[5] ? 'Що це означає і який далі відмінок?' : 'Що це означає?') : (noun ? 'Згадай німецьке слово з артиклем' : prep(w) ? 'Згадай німецькою, разом із прийменником' : 'Згадай німецьке слово')}</div></div>
    <button class="main" id="flip">Показати</button>`;
  $('#flip').onclick = () => {
    box.innerHTML = `<div class="card">${back(w)}</div><div class="two"><button class="main second" id="no">Ще не знаю</button><button class="main" id="yes">Знаю</button></div>`;
    $('#say').onclick = () => say(voice(w));
    $('#no').onclick = () => cb(false); $('#yes').onclick = () => cb(true); $('#yes').focus({ preventScroll: true });
  };
  $('#flip').focus({ preventScroll: true });
}
const frame = (href, label) => { paint(top(href, label) + '<div class="bar"><i style="width:0"></i></div><div class="wrap" id="box"></div>'); return $('#box'); };
const step = (i, n) => { $('.bar i').style.width = i / n * 100 + '%'; $('#cnt').textContent = `${Math.min(i + 1, n)} з ${n}`; };
const end = (big, text, btns) => paint(top('#home', 'Розділи') + `<div class="wrap end">${big ? `<div class="big">${big}</div>` : ''}<h2 lang="uk" style="font-family:var(--ui);font-size:28px">${text[0]}</h2><p class="dim" style="margin:12px 0 24px">${text[1]}</p><div class="acts">${btns.map((b, i) => `<button class="main ${i ? 'second' : ''}" data-go="${b[0]}">${b[1]}</button>`).join('')}</div></div>`);

/* ---------- слова: знайомство, потім самоперевірка ---------- */
function words(n, quick) {
  const l = L[n], box = frame(`#lesson-${n}`, 'Слова'), fresh = unseen(n);
  const ids = fresh.length ? fresh : l.words.map((_, k) => k), N = ids.length, W = i => l.words[ids[i]];
  let i = 0;
  const meet = () => {
    if (i === N) return test();
    step(i, N);
    box.innerHTML = `<div class="card">${back(W(i))}</div><div class="two"><button class="main second" id="prev" ${i ? '' : 'disabled'}>Назад</button><button class="main" id="nx">${i < N - 1 ? 'Далі' : 'Перевірити себе'}</button></div>`;
    $('#say').onclick = () => say(voice(W(i)));
    $('#prev').onclick = () => { i--; meet(); }; $('#nx').onclick = () => { i++; meet(); };
  };
  const test = () => {
    let q = mix(ids), ok = 0; const missed = new Set();
    const turn = () => {
      if (!q.length) { finish(n, 'words'); return end('', ['Слова вивчено', `${N - missed.size} з ${N} ти вписав з першого разу. Завтра вони прийдуть на повторення.`], [[`#lesson-${n}-verbs`, 'До дієслів'], [`#lesson-${n}`, 'До уроку']]); }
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
function conj(box, v, cb) {
  const f = forms(v), ask = [0, 1, 2, 4];      // wir і sie збігаються зі словниковою формою, крім sein
  if (v[0] === 'sein') ask.splice(3, 0, 3);
  box.innerHTML = `<div class="task"><div class="top" lang="de">${esc(v[0])}</div><div class="dim">${esc(v[1])}. Впиши форми теперішнього часу</div>
    <div class="cj">${WHO.map((p, i) => `<label for="c${i}" lang="de">${p}</label>${ask.includes(i) ? `<input id="c${i}" data-c="${i}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">` : `<span class="given" lang="de">${esc(f[i])}</span>`}`).join('')}</div>
    <div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div><button class="main" id="chk">Перевірити</button><div id="res" aria-live="polite"></div></div>`;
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
    $('#res').innerHTML = `<div class="res ${bad ? 'n' : 'y'}"><b>${bad ? `${ins.length - bad} з ${ins.length}` : 'Правильно'}</b><button id="say">Послухати</button></div><button class="main" id="nx">Далі</button>`;
    $('#say').onclick = () => say(f.map((x, i) => `${WHO[i].split(',')[0]} ${x}`).join('. '), true);
    $('#nx').onclick = () => cb(!bad); $('#nx').focus({ preventScroll: true }); $('#nx').scrollIntoView({ block: 'nearest' });
  };
  ins.forEach((i, k) => { i.onfocus = () => cur = i; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ins[k + 1] ? ins[k + 1].focus() : check(); } }; });
  $$('[data-k]', box).forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { cur.setRangeText(b.dataset.k, cur.selectionStart, cur.selectionEnd, 'end'); cur.focus(); }; });
  $('#chk').onclick = check; ins[0].focus({ preventScroll: true });
}
function verbs(n) {
  const v = L[n].verbs, N = v.list.length;
  paint(top(`#lesson-${n}`, 'Дієслова') + `<div class="wrap gram"><h2 style="font-family:var(--ui);font-size:28px">${esc(v.title)}</h2><div style="margin-top:16px">${v.text}</div>${conjTable(v.list)}<button class="main" id="ok" style="margin-top:16px">Потренуватися</button></div>`);
  $('#ok').onclick = () => {
    const box = frame(`#lesson-${n}`, 'Дієслова'), q = v.list.map((_, k) => k), missed = new Set(); let ok = 0;
    const turn = () => {
      if (!q.length) { finish(n, 'verbs'); return end('', ['Дієслова пройдено', `${N - missed.size} з ${N} без помилок із першого разу. Завтра вони прийдуть на повторення.`], [[`#lesson-${n}-grammar`, 'До граматики'], [`#lesson-${n}`, 'До уроку']]); }
      step(ok, N); const k = q.shift();
      conj(box, v.list[k], y => {
        if (y) { ok++; const id = `${n}v${k}`; if (!S.srs[id]) rate(id, true); else if (missed.has(k)) rate(id, false); }
        else { missed.add(k); q.splice(Math.min(1, q.length), 0, k); }
        turn();
      });
    };
    turn();
  };
}

/* ---------- граматика ---------- */
function grammar(n) {
  paint(top(`#lesson-${n}`, 'Граматика') + `<div class="wrap gram"><h2 style="font-family:var(--ui);font-size:30px">${esc(L[n].topic)}</h2><div style="margin-top:16px">${L[n].grammar}</div><button class="main" id="ok" style="margin-top:24px">Зрозуміло, до перекладу</button></div>`);
  $('#ok').onclick = () => { finish(n, 'grammar'); go(`#lesson-${n}-translate`); };
}

/* ---------- вправи ---------- */
const norm = s => s.trim().toLowerCase().replace(/[.,!?„“"”»«]/g, '').replace(/\s+/g, ' ');
const flat = s => norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const KEYS = ['ä', 'ö', 'ü', 'ß'];
function task(box, t, cb) {
  const right = t.t === 'c' ? t.o[t.a] : t.t === 'o' ? t.w.join(' ') + '.' : t.a[0];
  const full = t.t === 'c' && !t.q.includes('___') ? right : t.q ? t.q.replace('___', right) : right;
  const ask = t.ask || { c: 'Вибери відповідь', f: 'Впиши слово в потрібній формі', o: 'Склади речення', t: 'Переклади німецькою' }[t.t];
  const q = t.q ? esc(t.q).replace('___', '<span aria-label="пропуск">_____</span>') + (t.h ? ` <span class="dim">(${esc(t.h)})</span>` : '') : esc(t.uk);
  const field = `<input id="in" aria-label="Відповідь" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div><button class="main" id="chk">Перевірити</button>${t.top ? '<button class="main second" id="skip">Не пам’ятаю</button>' : ''}`;
  box.innerHTML = `<div class="task">${t.top ? `<div class="top">${esc(t.top)}</div>` : ''}<div class="dim">${esc(ask)}</div><div class="q" lang="${t.q ? 'de' : 'uk'}">${q}</div>${t.sub ? `<p class="dim sub">${esc(t.sub)}</p>` : ''}<div id="area">${
    t.t === 'c' ? `<div class="opts">${t.o.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`
    : t.t === 'o' ? '<div class="line"></div><div class="tiles"></div><button class="main" id="chk" disabled>Перевірити</button>' : field}</div><div id="res" aria-live="polite"></div></div>`;
  const result = (ok, extra = '') => {
    $$('#area button, #area input').forEach(b => b.disabled = true); $('#chk')?.remove(); $('#skip')?.remove(); $('.keys')?.remove();
    $('#res').innerHTML = `<div class="res ${ok ? 'y' : 'n'}"><b>${ok ? 'Правильно' : 'Не зовсім'}</b>${ok && t.t === 'c' ? '' : `<p class="a" lang="de">${esc(full)}</p>`}<p>${extra}${esc(t.e)}</p>${t.voice ? '<button id="say">Послухати</button>' : ''}</div><button class="main" id="nx">Далі</button>`;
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
function trans(box, t, cb) {
  const all = t[1].flatMap(expand), mark = /\?$/.test(t[0]) ? '?' : '.';
  box.innerHTML = `<div class="task"><div class="dim">Переклади німецькою</div><div class="q" lang="uk">${esc(t[0])}</div>
    <textarea id="in" rows="2" lang="de" aria-label="Переклад" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
    <div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>
    <button class="main" id="chk">Перевірити</button><div class="two" id="aid"><button class="main second" id="hint">Підказка</button><button class="main second" id="skip">Не знаю</button></div><p id="hw" lang="de" hidden>${esc(t[2])}</p><div id="res" aria-live="polite"></div></div>`;
  const inp = $('#in');
  $$('[data-k]', box).forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { inp.setRangeText(b.dataset.k, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); }; });
  const done = given => {
    const mine = toks(given), best = all.map(v => { const w = toks(v); return { v, w, ...align(mine, w) }; }).reduce((a, b) => b.cost < a.cost ? b : a), ok = mine.length > 0 && best.cost === 0;
    const tips = [];
    if (ok && mine.some((w, i) => w.toLowerCase() !== best.w[i].toLowerCase())) tips.push('Зверни увагу на літери ä, ö, ü, ß.');
    if (ok && mine.some((w, i) => i && /^[A-ZÄÖÜ]/.test(best.w[i]) && !/^[A-ZÄÖÜ]/.test(w))) tips.push('Іменники пишемо з великої літери.');
    if (!ok && mine.length === best.w.length && [...mine].map(flat).sort().join() === [...best.w].map(flat).sort().join()) tips.push('Слова правильні, а порядок інший.');
    inp.disabled = true; $('#chk').remove(); $('#aid').remove(); $('.keys', box).remove(); $('#hw').hidden = true;
    const line = (w, set, tag) => w.map((x, i) => set.has(i) ? esc(x) : `<${tag}>${esc(x)}</${tag}>`).join(' ');
    $('#res').innerHTML = `<div class="res ${ok ? 'y' : 'n'}"><b>${ok ? 'Правильно' : mine.length ? 'Не зовсім' : 'Ось відповідь'}</b>
      ${!ok && mine.length ? `<p class="a mine" lang="de">${line(mine, best.A, 's')}</p>` : ''}<p class="a" lang="de">${ok || !mine.length ? esc(best.v) : line(best.w, best.B, 'mark')}${mark}</p>
      <p>${tips.map(esc).join(' ')} ${esc(t[3])}</p><button id="say">Послухати</button></div><button class="main" id="nx">Далі</button>${!ok && mine.length ? '<button class="main second" id="mineok">Мій варіант теж правильний</button>' : ''}`;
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
  const l = L[n], box = frame(`#lesson-${n}`, 'Переклад'), N = l.translate.length; let i = 0, ok = 0;
  const turn = () => {
    if (i === N) {
      finish(n, 'translate', ok); const bad = N - ok;
      return end(`${ok} з ${N}`, [ok >= N * .85 ? 'Чисто спрацьовано' : ok >= N * .6 ? 'Справа рухається' : 'Варто перечитати граматику', bad ? `Завтра ти ще раз побачиш ${bad} ${plural(bad, 'речення, де була помилка', 'речення, де були помилки', 'речень, де були помилки')}.` : 'Жодної помилки.'],
        ok >= N * .6 ? [[`#lesson-${n}-story`, 'Читати розділ'], [`#lesson-${n}-translate`, 'Пройти ще раз']] : [[`#lesson-${n}-grammar`, 'До граматики'], [`#lesson-${n}-story`, 'Читати розділ']]);
    }
    step(i, N); trans(box, l.translate[i], y => { if (y) ok++; else rate(`${n}p${i}`, false); i++; turn(); });
  };
  turn();
}

/* ---------- розділ ---------- */
const WORD = /([A-Za-zÄÖÜäöüß]+)/;
function story(n) {
  const l = L[n];
  paint(top(`#lesson-${n}`, 'Розділ') + `<div class="wrap story"><h2 lang="de">${esc(l.title)}</h2><p class="dim" style="font:15px/1.5 var(--ui);margin-bottom:20px">Торкнися слова, щоб побачити переклад і за бажанням додати його в картки.</p>
    ${l.story.map((p, i) => `<section><p lang="de">${p[0].split(WORD).map((w, k) => k % 2 ? `<span class="g">${w}</span>` : esc(w)).join('')}</p>
      <div class="tools"><button data-s="${i}">Послухати</button><button data-u="${i}" aria-expanded="false">Переклад</button></div><p class="uk" id="uk${i}" hidden>${esc(p[1])}</p></section>`).join('')}
    <p class="src">${esc(l.source || 'Текст написано для цього курсу за мотивами казок.')}</p>
    <button class="main" id="quiz" style="margin-top:24px;font-family:var(--ui)">До запитань</button></div>`);
  $('.story').onclick = e => {
    const g = e.target.closest('.g'), s = e.target.closest('[data-s]'), u = e.target.closest('[data-u]');
    if (g) { const w = g.textContent; hide(); g.classList.add('on'); wordTip(n, w.toLowerCase(), w); }
    else hide();
    if (s) say(l.story[s.dataset.s][0], true);
    if (u) { const p = $('#uk' + u.dataset.u); p.hidden = !p.hidden; u.setAttribute('aria-expanded', !p.hidden); u.textContent = p.hidden ? 'Переклад' : 'Сховати'; }
  };
  $('#quiz').onclick = () => {
    const box = frame(`#lesson-${n}`, 'Запитання'), N = l.quiz.length; let i = 0, ok = 0;
    const turn = () => {
      if (i === N) {
        finish(n, 'story', ok); const nx = PLAN.find(p => p.n === n + 1);
        return end(`${ok} з ${N}`, [`Розділ ${n} прочитано`, nx ? `Далі: «${esc(nx.uk)}».${L[n + 1] ? '' : ' Цей розділ ще пишеться.'}` : 'Це кінець історії.'], [...(L[n + 1] ? [[`#lesson-${n + 1}`, `Розділ ${n + 1}`]] : []), ...(l.talk ? [[`#lesson-${n}-talk`, 'Поговорити з Claude']] : []), ['#home', 'До розділів']]);
      }
      step(i, N); task(box, l.quiz[i], y => { if (y) ok++; i++; turn(); });
    };
    turn();
  };
}

/* ---------- розмова з Claude: готовий текст у новому чаті ---------- */
const HOW = [['Drück auf „Sprechen“. Ein neuer Chat mit Claude öffnet sich, und der Text ist schon da.', 'Натисни «Sprechen». Відкриється новий чат Claude, і текст уже буде там.'],
  ['Ist das Feld leer? Dann füge den Text ein. Er ist schon kopiert.', 'Поле порожнє? Тоді встав текст. Він уже скопійований.'],
  ['Schick den Text ab, schalte den Sprachmodus ein und sprich!', 'Надішли текст, увімкни голосовий режим і говори!']];
const both = ([de, uk]) => `<span class="dl" lang="de">${esc(de)}</span><span class="ul">${esc(uk)}</span>`;
const PHRASES = [['Wie bitte?', 'Перепрошую?'], ['Noch einmal, bitte.', 'Ще раз, будь ласка.'], ['Langsamer, bitte.', 'Повільніше, будь ласка.'], ['Ich verstehe nicht.', 'Я не розумію.'], ['Hilfe!', 'Допоможи! Claude підкаже українською.'], ['Stopp!', 'Стоп! Кінець розмови і розбір помилок.']];
const talkText = n => {
  const l = L[n], own = Object.keys(S.srs).filter(id => /^\d+g/.test(id) && S.srs[id][0] > 0 && item(id)).map(id => { const m = id.match(/^(\d+)g(.+)$/); return look(+m[1], m[2]).de; }).slice(-15);
  return `Let's role-play so I can practise speaking German.

I am the detective Emil Falk in the noir fairy-tale city of Grimmstadt. You are ${l.talk.role}

Rules:
- Speak only German, level ${n < 5 ? 'A1' : 'A2'}: one or two short sentences, present tense, then one question or a hint to ask about. Wait for my answer.
- Stay in character and let the case move forward a little each time.
- Grammar I am practising: ${l.topic}.
- Use these words often: ${l.words.map(w => w[0] + (prep(w) ? ' ' + prep(w) : '')).concat(own).join(', ')}.
- I speak by voice, so ignore spelling and punctuation.
- If I say "Hilfe", give me a short hint in Ukrainian. If I don't understand, say it more simply.
- Don't correct me during the conversation. When I say "Stopp", leave the role and explain my three most important mistakes in Ukrainian, with the correct German sentences.

Start now with your first line.`;
};
function talk(n) {
  const l = L[n]; if (!l.talk) return lesson(n);
  const text = talkText(n);
  paint(top(`#lesson-${n}`, 'Розмова') + `<div class="wrap talkp" style="padding-top:28px"><h2 lang="de">${esc(l.talk.who)}</h2><p style="margin-top:12px">${both(l.talk.task)}</p>
    <ol>${HOW.map(x => `<li>${both(x)}</li>`).join('')}</ol>
    <a class="main gob" id="gotalk" target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(text)}"><span lang="de">Sprechen</span><small>Поговорити</small></a>
    <button class="main second" id="cp" style="margin-top:10px"><span lang="de">Nur den Text kopieren</span><small>Лише скопіювати текст</small></button>
    <h3><span lang="de">Nützliche Sätze</span><small>Фрази, що виручать</small></h3><ul class="mw">${PHRASES.map(([a, b]) => `<li><span><b lang="de">${a}</b><small>${b}</small></span></li>`).join('')}</ul>
    <details class="md" style="margin-top:20px"><summary>Що отримає Claude</summary><pre id="tt"></pre></details></div>`);
  $('#tt').textContent = text;
  const copy = async () => { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } };
  $('#gotalk').addEventListener('click', () => { copy(); });
  $('#cp').onclick = async () => note(await copy() ? 'Скопійовано. Встав у новий чат Claude.' : 'Не вдалося скопіювати. Відкрий «Що отримає Claude» і скопіюй вручну.');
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
  for (const l of Object.values(L)) { const i = l.words.findIndex(w => { const x = w[0].replace(/^(der|die|das|sich) /, '').toLowerCase(), pl = w[1].replace(/^die /, '').toLowerCase(); return x === key || x === b || (/^die /.test(w[1]) && pl === key); }); if (i >= 0) return l.n; }
};
const added = (key, g) => Object.keys(S.srs).find(id => { const m = id.match(/^(\d+)g(.+)$/); if (!m || S.srs[id][0] < 1 || !L[m[1]]?.gloss[m[2]]) return false; const b = lemma(g); return m[2] === key || (b && lemma(L[m[1]].gloss[m[2]]) === b); });
function wordTip(n, key, w) {
  const g = L[n].gloss[key] || '', les = inLesson(key, g), id = added(key, g);
  const foot = /прізвище|^ім’я (?!,)/.test(g) && !/^ім’я, прізвище/.test(g) && !/тут ще/.test(g) ? '' : les && les <= n ? `<small>Є в словах уроку ${les}</small>` : id ? `<small>Уже в картках</small><button data-del="${id}">Прибрати</button>` : `<button data-add="${n}g${key}">Вчити</button>${les ? `<small>Також буде в уроці ${les}</small>` : ''}`;
  show(`<div><b lang="de">${esc(w)}</b>${esc(g)}</div>${foot ? `<div class="tf">${foot}</div>` : ''}`); clearTimeout(tipT); tipT = setTimeout(hide, 15000);
}
const drop = id => { S.srs[id] = [-1, today(), now()]; save(); };
tip.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'), d = e.target.closest('[data-del]');
  if (a) { S.srs[a.dataset.add] = [1, today() + 1, now()]; save(); note('Додано в картки. Прийде на повторення завтра.'); }
  if (d) { drop(d.dataset.del); note('Прибрано з карток.'); }
});
function textCard(box, id, dir, cb) {
  const [, n, key] = id.match(/^(\d+)g(.+)$/), x = look(+n, key), short = x.g.replace(/\s*\([^)]*\)/g, '').split(';')[0];
  const gap = x.sent[0].split(WORD).map((w, k) => k % 2 && w.toLowerCase() === key ? '_____' : w).join('');
  box.innerHTML = `<div class="card"><div class="w" lang="${dir}">${esc(dir === 'de' ? x.de.replace(/^(der|die|das) /, '') : short)}</div><p class="ex" lang="de">${esc(dir === 'de' ? x.sent[0] : gap)}</p>
    <div class="hint">${dir === 'de' ? 'Що це означає?' : 'Згадай німецьке слово'}</div></div><button class="main" id="flip">Показати</button>`;
  $('#flip').onclick = () => {
    box.innerHTML = `<div class="card"><div class="w" lang="de">${word([x.de])}</div><div class="tr">${esc(x.g)}</div><p class="ex"><span lang="de">${esc(x.sent[0])}</span>${x.sent[1] ? `<small>${esc(x.sent[1])}</small>` : ''}</p><button class="say" id="say">Послухати</button></div><div class="two"><button class="main second" id="no">Ще не знаю</button><button class="main" id="yes">Знаю</button></div>`;
    $('#say').onclick = () => say(x.de + '. ' + x.sent[0]); $('#no').onclick = () => cb(false); $('#yes').onclick = () => cb(true); $('#yes').focus({ preventScroll: true });
  };
  $('#flip').focus({ preventScroll: true });
}
function mywords() {
  const act = Object.keys(S.srs).filter(id => S.srs[id][0] > 0 && item(id)), t = today();
  const when = id => { const d = S.srs[id][1] - t; return d <= 0 ? 'сьогодні' : d === 1 ? 'завтра' : `через ${d} ${plural(d, 'день', 'дні', 'днів')}`; };
  const row = (de, uk, id, del) => `<li><span><b lang="de">${esc(de)}</b><small>${esc(uk)}</small></span><em>${when(id)}</em>${del ? `<button data-rm="${id}" aria-label="Прибрати ${esc(de)}">Прибрати</button>` : ''}</li>`;
  const own = act.filter(id => /^\d+g/.test(id)).sort((a, b) => S.srs[a][1] - S.srs[b][1]), les = Object.values(L).map(l => [l, act.filter(id => id.startsWith(l.n + 'w')).sort((a, b) => a.slice(2) - b.slice(2))]).filter(x => x[1].length), d = due().length;
  paint(top('#home', 'Розділи') + `<div class="wrap" style="padding-top:28px"><h2 style="font-family:var(--ui);font-size:30px">Мої слова</h2><p class="dim" style="margin-top:10px">Поруч зі словом видно, коли воно прийде на повторення.</p>
    ${d ? `<button class="main" data-go="#review">Повторити ${d} ${plural(d, 'картку', 'картки', 'карток')}</button>` : ''}
    <h3>Додані з текстів${own.length ? `: ${own.length}` : ''}</h3>${own.length ? `<ul class="mw">${own.map(id => { const m = id.match(/^(\d+)g(.+)$/), x = look(+m[1], m[2]); return row(x.de, x.g, id, true); }).join('')}</ul>` : '<p class="dim">Поки порожньо. Торкнися слова в розділі історії й натисни «Вчити».</p>'}
    <h3>Слова з уроків</h3>${les.length ? les.map(([l, ids]) => `<details class="md"><summary>Урок ${l.n}<span class="pc">${ids.length} з ${l.words.length}</span></summary><ul class="mw">${ids.map(id => { const w = item(id); return row(w[0] + (w[5] ? ' ' + prep(w) : ''), w[2], id); }).join('')}</ul></details>`).join('') : '<p class="dim">З’являться після етапу «Слова: перевірка».</p>'}</div>`);
  $$('[data-rm]').forEach(b => b.onclick = () => { const y = scrollY; drop(b.dataset.rm); mywords(); scrollTo(0, y); note('Прибрано з карток.'); });
}

/* ---------- повторення ---------- */
function review() {
  const q = mix(due()).slice(0, 30), N = q.length; let i = 0, ok = 0;
  if (!N) return end('', ['На сьогодні все', 'Нові картки з’являться завтра або після нового уроку.'], [['#home', 'До розділів']]);
  const box = frame('#home', 'Повторення');
  const turn = () => {
    if (i === N) { const r = due().length; return end(`${ok} з ${N}`, ['Повторення завершено', 'Що знав, повернеться пізніше. Що забув, прийде завтра.'], r ? [['#review', `Ще ${r}`], ['#home', 'До розділів']] : [['#home', 'До розділів']]); }
    step(i, N); const id = q[i], x = item(id), cb = y => { if (y) ok++; rate(id, y); i++; turn(); };
    /^\d+g/.test(id) ? textCard(box, id, S.srs[id][0] % 2 ? 'uk' : 'de', cb) : id.includes('v') ? conj(box, x, cb) : id.includes('p') ? trans(box, x, cb) : Array.isArray(x) ? card(box, x, S.srs[id][0] % 2 ? 'uk' : 'de', cb) : task(box, x, cb);
  };
  turn();
}

/* ---------- прогрес ---------- */
function progress() {
  const ids = Object.keys(S.srs).filter(i => S.srs[i][0] > 0 && item(i)), w = ids.filter(i => /^\d+[wg]/.test(i));
  const strong = w.filter(i => S.srs[i][0] >= 4).length;
  paint(top('#home', 'Розділи') + `<div class="wrap set" style="padding-top:28px"><h2 style="font-family:var(--ui);font-size:30px">Мій прогрес</h2>
    <p style="margin-top:14px">Слів у роботі: <b>${w.length}</b>. Міцно запам’ятав: <b>${strong}</b>. Речень на повторенні: <b>${ids.filter(i => /^\d+p/.test(i)).length}</b>.</p>
    ${canSave ? '' : '<p><b>Браузер не дозволяє зберігати прогрес.</b> Можливо, відкрито приватне вікно.</p>'}
    <h3>Синхронізація</h3><div id="sync"></div>
    <h3>Зберегти копію</h3><p class="dim">Запасний варіант: скопіюй код і збережи його в нотатках.</p>
    <textarea id="out" readonly aria-label="Код прогресу"></textarea><button class="main" id="copy">Скопіювати код</button>
    <h3>Відновити з копії</h3><p class="dim">Код замінить прогрес, який є зараз${Y ? ', на всіх пристроях' : ''}.</p><textarea id="inp" aria-label="Встав код"></textarea><button class="main second" id="load">Відновити</button>
    <h3>Почати спочатку</h3>${Y ? '<p class="dim">Стирає прогрес на всіх пристроях.</p>' : ''}<button class="main second" id="wipe">Стерти прогрес</button></div>`);
  drawSync();
  $('#out').value = JSON.stringify(S);
  $('#copy').onclick = async () => { try { await navigator.clipboard.writeText($('#out').value); note('Скопійовано.'); } catch { $('#out').select(); note('Код виділено, скопіюй його вручну.'); } };
  $('#load').onclick = () => {
    try { const o = JSON.parse($('#inp').value); if (o?.v !== 1) throw 0; S = clean(o); S.r = Date.now(); save(); progress(); note('Прогрес відновлено.'); }
    catch { note('Код не підходить. Перевір, чи скопійовано його повністю.'); }
  };
  let sure = false; $('#wipe').onclick = e => { if (!sure) { sure = true; e.target.textContent = 'Точно стерти? Натисни ще раз'; return; } S = clean(null); S.r = Date.now(); save(); progress(); note('Прогрес стерто.'); };
}

/* ---------- таблиця відмінювань ---------- */
const ROWS = ['Nominativ|хто? що?', 'Akkusativ|кого? що?', 'Dativ|кому? де?', 'Genitiv|чий?'];
const grid = (head, rows, cells) => `<table><thead><tr><th></th>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${cells.map((r, i) => {
  const [a, b] = rows[i].split('|'); return `<tr><th scope="row"><b lang="de">${a}</b>${b ? `<small>${b}</small>` : ''}</th>${r.split(' ').map((c, k) => `<td lang="de">${i && c !== '–' && c !== cells[0].split(' ')[k] ? `<mark>${c}</mark>` : c}</td>`).join('')}</tr>`; }).join('')}</tbody></table>`;
const RODY = ['чол.', 'жін.', 'сер.', 'мн.'];
const STRONG = ['essen|isst|їсти', 'fressen|frisst|жерти, їсти (про тварин)', 'geben|gibt|давати', 'treffen|trifft|зустрічати', 'vergessen|vergisst|забувати', 'werfen|wirft|кидати', 'sterben|stirbt|помирати', 'brechen|bricht|ламати', 'werden|wird|ставати', 'sehen|sieht|бачити', 'stehlen|stiehlt|красти', 'geschehen|geschieht|ставатися (es geschieht)', 'fallen|fällt|падати', 'gefallen|gefällt|подобатися', 'fangen|fängt|ловити', 'halten|hält|тримати', 'lassen|lässt|лишати, дозволяти', 'wachsen|wächst|рости', 'laufen|läuft|бігти, іти'];
const tablesHtml = () => {
  const verbs = Object.values(L).flatMap(l => l.words).filter(w => w[5]);
  const vs = c => verbs.filter(w => w[5].endsWith(c)).map(w => `<li><span lang="de"><b>${esc(w[0])}</b> ${esc(prep(w))}</span><small>${esc(w[2])}</small></li>`).join('');
  const parts = [
    ['Артиклі', `<h3>Означений: der, die, das</h3>${grid(RODY, ROWS, ['der die das die', 'den die das die', 'dem der dem den', 'des der des der'])}
      <h3>Неозначений: ein</h3>${grid(RODY, ROWS, ['ein eine ein –', 'einen eine ein –', 'einem einer einem –', 'eines einer eines –'])}
      <h3>mein, kein</h3>${grid(RODY, ROWS, ['mein meine mein meine', 'meinen meine mein meine', 'meinem meiner meinem meinen', 'meines meiner meines meiner'])}
      <p>Так само <i>kein, dein, sein, ihr, unser, euer, Ihr</i>.</p>
      <h3>Коли змінюється сам іменник</h3>
      <p>Dativ множини додає <b>-n</b>: <i>die Kinder, mit den Kinder<b>n</b></i>. Не додає, якщо множина вже на -n або на -s.</p>
      <p>Genitiv чоловічого й середнього роду додає <b>-s</b> або <b>-es</b>: <i>das Ende des Märchen<b>s</b></i>.</p>
      <p>Деякі слова чоловічого роду мають <b>-n</b> або <b>-en</b> всюди, крім Nominativ: <i>der Mensch, den Mensch<b>en</b></i>; <i>der Junge, den Junge<b>n</b></i>; <i>der Nachbar, den Nachbar<b>n</b></i>.</p>`],
    ['Займенники', grid(['Nom.', 'Akk.', 'Dat.'], ['я', 'ти', 'він', 'вона', 'воно', 'ми', 'ви', 'вони', 'Ви', 'хто', 'що'], ['ich mich mir', 'du dich dir', 'er ihn ihm', 'sie sie ihr', 'es es ihm', 'wir uns uns', 'ihr euch euch', 'sie sie ihnen', 'Sie Sie Ihnen', 'wer wen wem', 'was was –']).replace(/<\/?mark>/g, '')],
    ['Прийменники', `<h3>Завжди Akkusativ</h3><p class="de">durch, für, gegen, ohne, um</p><h3>Завжди Dativ</h3><p class="de">aus, außer, bei, mit, nach, seit, von, zu</p>
      <h3>Куди? Akkusativ. Де? Dativ</h3><p class="de">in, an, auf, unter, über, vor, hinter, neben, zwischen</p>
      <p><i>Ich gehe in <b>den</b> Wald.</i> Куди? <i>Ich bin in <b>dem</b> Wald (im Wald).</i> Де?</p>
      <h3>Genitiv</h3><p class="de">während, wegen, trotz, statt</p>
      <h3>Скорочення</h3><p><i>im</i> = in dem, <i>am</i> = an dem, <i>beim</i> = bei dem, <i>vom</i> = von dem, <i>zum</i> = zu dem, <i>zur</i> = zu der, <i>ins</i> = in das, <i>ans</i> = an das</p>`],
    ['Прикметники', `<p>Закінчення залежить від того, що стоїть перед прикметником.</p>
      <h3>Після der, die, das</h3><p class="de">der alte Mann</p>${grid(RODY, ROWS, ['-e -e -e -en', '-en -e -e -en', '-en -en -en -en', '-en -en -en -en'])}
      <h3>Після ein, kein, mein</h3><p class="de">ein alter Mann</p>${grid(RODY, ROWS, ['-er -e -es -en', '-en -e -es -en', '-en -en -en -en', '-en -en -en -en'])}
      <h3>Без артикля</h3><p class="de">alter Wein</p>${grid(RODY, ROWS, ['-er -e -es -e', '-en -e -es -e', '-em -er -em -en', '-en -er -en -er'])}`],
    ['Відмінювання дієслів', `<h3>Звичайні</h3><p>Корінь + закінчення: <i>ich -e, du -st, er -t, wir -en, ihr -t, sie -en</i>. Після <b>-t</b> і <b>-d</b> додається e: <i>du wartest</i>.</p>
      ${Object.values(L).map(l => `<h3>${esc(l.verbs.title)}</h3>${conjTable(l.verbs.list)}`).join('')}
      <h3>Інші сильні дієслова з казок</h3><p>Форма для <i>er</i>. Для <i>du</i> та сама голосна.</p>
      <ul class="vs">${STRONG.map(s => { const [a, b, c] = s.split('|'); return `<li><span lang="de"><b>${a}</b> – er ${b}</span><small>${c}</small></li>`; }).join('')}</ul>`],
    ['Дієслово + відмінок', `<p>Усе, що вже було в уроках. Список росте разом із ними.</p><h3>Akkusativ</h3><ul class="vs">${vs('Akkusativ')}</ul><h3>Dativ</h3><ul class="vs">${vs('Dativ')}</ul>`]
  ];
  return `<div class="jump">${parts.map((p, i) => `<button data-j="${i}">${p[0]}</button>`).join('')}</div>${parts.map((p, i) => `<section data-s${i}><h2>${p[0]}</h2>${p[1]}</section>`).join('')}`;
};
const tables = () => { paint(top('#home', 'Розділи') + `<div class="wrap gram tabs">${tablesHtml()}</div>`); $('#tb').remove(); };
document.addEventListener('click', e => {
  const j = e.target.closest('[data-j]'), d = $('#tab');
  if (j) return j.closest('.tabs').querySelector(`[data-s${j.dataset.j}]`).scrollIntoView({ block: 'start' });
  if (e.target.closest('#tb')) {       // поверх екрана, щоб не загубити вправу
    menu(false);
    d.innerHTML = `<header><span class="ttl">Таблиця відмінювань</span><button id="tc">Закрити</button></header><div class="wrap gram tabs">${tablesHtml()}</div>`;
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
addEventListener('hashchange', route);
route();
sync();
if (/^https?:$/.test(location.protocol) && 'serviceWorker' in navigator && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
