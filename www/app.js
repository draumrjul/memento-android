'use strict';
// Memento mobile. Simple on purpose: what to do today, a quick way to jot an idea, your clients, your prompts.
// Shows the copy of Memento that your PC keeps in your Supabase project, live, and sends the changes you make here to the PC.
const $ = (s, r = document) => r.querySelector(s);
function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'value') n.value = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) { if (kid == null || kid === false) continue; n.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return n;
}
const LS = { get: (k) => localStorage.getItem('memento.' + k) || '', set: (k, v) => localStorage.setItem('memento.' + k, v) };
const pad = (n) => String(n).padStart(2, '0');
const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayKey = () => keyOf(new Date());
const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return keyOf(d); };
const DAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
function fmtDay(k) {
  if (!k) return 'Qualquer hora';
  if (k === todayKey()) return 'Hoje';
  if (k === addDays(todayKey(), 1)) return 'Amanhã';
  const d = new Date(k + 'T12:00:00');
  return `${DAYS[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
}

let sb = null, snap = null, snapAt = '', pending = [], live = false, tab = 'today', sheet = null, dirty = false, shell = null;
let queue = []; try { queue = JSON.parse(LS.get('queue') || '[]'); } catch { queue = []; }
let openChannel = '', openClient = '', loadErr = '', noteDraft = '';
const acked = new Set(), expanded = new Set();
const app = $('#app');

// ------------------------------------------------------------- data
function model() {
  const m = snap ? structuredClone(snap) : { tasks: [], clients: [], prompts: [], marks: [], today: todayKey(), colors: {} };
  [...pending.map(p => p.op), ...queue].forEach((op, i) => {
    const t = m.tasks.find(x => x.id === op.id);
    if (op.t === 'task.add') m.tasks.push({ id: 'tmp-' + i, title: op.title, status: 'todo', done: false, date: op.date || '', clientId: op.clientId || '', goal: false, order: null, est: 0 });
    else if (op.t === 'task.done' && t) { t.done = !!op.done; if (!op.done && t.status === 'later') t.status = 'todo'; }
    else if (op.t === 'task.status' && t) t.status = op.status;
    else if (op.t === 'task.date' && t) t.date = op.date || '';
    else if (op.t === 'note.add') { const c = (m.channels || []).find(x => x.id === op.channelId); if (c) c.notes.push({ id: 'tmp-' + i, text: op.text, created: Date.now(), pinned: false }); }
  });
  return m;
}
function applyColors(c) {
  const r = document.documentElement.style;
  const map = { bg: '--bg', side: '--side', card: '--card', text: '--text', muted: '--muted', line: '--line', accent: '--accent' };
  for (const [k, v] of Object.entries(map)) if (c && c[k]) r.setProperty(v, c[k]);
  const meta = $('meta[name="theme-color"]'); if (meta && c?.side) meta.setAttribute('content', c.side);
}
async function loadAll() {
  if (!sb) return;
  try {
    const a = await sb.from('memento_snapshot').select('data,updated_at').maybeSingle();
    if (a.error) throw a.error;
    if (a.data) { snap = a.data.data; snapAt = a.data.updated_at; applyColors(snap.colors); }
    const b = await sb.from('memento_ops').select('id,op').is('applied_at', null).order('id');
    if (b.error) throw b.error;
    pending = [...(b.data || []), ...pending.filter(p => typeof p.id === 'string')];
    loadErr = '';
    flushQueue();
  } catch (e) { loadErr = e.message || String(e); live = false; }
  render();
}
function subscribe() {
  sb.channel('memento')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'memento_snapshot' }, (p) => {
      if (p.new && p.new.data) { snap = p.new.data; snapAt = p.new.updated_at; applyColors(snap.colors); render(); }
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'memento_ops' }, (p) => {
      const row = p.new && p.new.id ? p.new : p.old;
      if (!row) return;
      if ((p.eventType === 'UPDATE' && p.new.applied_at) || p.eventType === 'DELETE') { acked.add(row.id); pending = pending.filter(o => o.id !== row.id); render(); }
    })
    .subscribe((s) => { live = s === 'SUBSCRIBED'; render(); });
}
async function sendOp(op) {
  if (!sb) return;
  const tmp = { id: 'local-' + Math.random(), op };   // shows at once; the PC confirms it a moment later
  pending.push(tmp); render();
  try {
    const { data, error } = await sb.from('memento_ops').insert({ op }).select('id').single();
    if (error) throw error;
    if (acked.has(data.id)) pending = pending.filter(p => p !== tmp); else tmp.id = data.id;
  } catch {
    pending = pending.filter(p => p !== tmp);
    queue.push(op); LS.set('queue', JSON.stringify(queue));
    toast('Sem conexão: envio quando voltar');
  }
  render();
}
async function flushQueue() {
  if (!sb || !queue.length) return;
  const rest = [];
  for (const op of queue) {
    try { const { error } = await sb.from('memento_ops').insert({ op }); if (error) throw error; } catch { rest.push(op); }
  }
  queue = rest; LS.set('queue', JSON.stringify(queue));
}
function toast(msg) { const t = el('div', { class: 'toast' }, msg); document.body.append(t); setTimeout(() => t.remove(), 2200); }
// Text typed into a quick box becomes a task: the first line is the title, the rest is the description.
function addIdea(text, date, clientId) {
  const lines = String(text || '').trim().split('\n');
  const title = (lines.shift() || '').trim().slice(0, 300);
  if (!title) return false;
  sendOp({ t: 'task.add', title, desc: lines.join('\n').trim(), date: date || '', clientId: clientId || '' });
  return true;
}

// ------------------------------------------------------------- login
function showLogin(msg) {
  const url = el('input', { value: LS.get('url'), placeholder: 'https://xxxxxxxx.supabase.co', autocapitalize: 'off', spellcheck: 'false' });
  const key = el('input', { value: LS.get('key'), placeholder: 'chave anon public (eyJ…)', autocapitalize: 'off', spellcheck: 'false' });
  const email = el('input', { value: LS.get('email'), type: 'email', placeholder: 'email', autocapitalize: 'off' });
  const pass = el('input', { type: 'password', placeholder: 'senha' });
  const err = el('div', { class: 'err' }, msg || '');
  const go = el('button', { class: 'btn', style: { width: '100%' }, onclick: async () => {
    err.textContent = ''; go.disabled = true;
    try {
      if (!window.supabase) throw new Error('Sem internet para carregar o app. Tente de novo.');
      LS.set('url', url.value.trim().replace(/\/+$/, '')); LS.set('key', key.value.trim()); LS.set('email', email.value.trim());
      sb = supabase.createClient(LS.get('url'), LS.get('key'), { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'memento-auth' } });
      const { error } = await sb.auth.signInWithPassword({ email: email.value.trim(), password: pass.value });
      if (error) throw error;
      await start();
    } catch (e) { err.textContent = e.message || String(e); sb = null; }
    go.disabled = false;
  } }, 'Entrar');
  const f = (label, input) => el('div', { class: 'field' }, el('label', {}, label), input);
  shell = null;
  app.replaceChildren(el('div', { class: 'login' }, el('h1', {}, 'Memento'), el('p', { class: 'pill' }, 'Entre com a mesma conta do Supabase que você conectou no Memento do PC.'),
    f('URL do projeto', url), f('Chave anon public', key), f('Email', email), f('Senha', pass), err, go));
}

// ------------------------------------------------------------- lists
function taskRow(t, m) {
  const cl = m.clients.find(c => c.id === t.clientId);
  const meta = [t.start ? t.start + (t.end ? '–' + t.end : '') : '', cl && !cl.emoji ? cl.name : '', t.est ? t.est + ' min' : '', t.due ? 'prazo ' + fmtDay(t.due) : ''].filter(Boolean).join(' · ');
  return el('div', { class: 'row' + (t.done ? ' done' : '') },
    el('button', { class: 'check' + (t.done ? ' on' : ''), 'aria-label': 'Concluir', onclick: () => sendOp({ t: 'task.done', id: t.id, done: !t.done }) }, t.done ? '✓' : ''),
    cl && cl.emoji ? el('span', { class: 'cbadge', title: cl.name }, cl.emoji) : null,
    el('div', { class: 'tmain', onclick: () => { sheet = { type: 'task', id: t.id }; render(); } },
      el('div', { class: 'ttitle' }, t.goal ? el('span', { class: 'star' }, '★') : null, t.title), meta ? el('div', { class: 'tmeta' }, meta) : null));
}
const byOrder = (a, b) => (a.order ?? 1e9) - (b.order ?? 1e9);
function group(title, list, m) { return list.length ? [el('h2', {}, `${title} · ${list.length}`), ...list.map(t => taskRow(t, m))] : []; }

function viewToday(m) {
  const today = todayKey();
  const mine = m.tasks.filter(t => t.date === today || (!t.done && t.status === 'doing'));
  const open = mine.filter(t => !t.done);
  const doing = open.filter(t => t.status === 'doing').sort(byOrder), todo = open.filter(t => t.status !== 'doing' && t.status !== 'later').sort(byOrder);
  const later = open.filter(t => t.status === 'later'), done = mine.filter(t => t.done);
  const soon = (m.marks || []).filter(k => k.date <= addDays(today, 7)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  const out = [el('div', { class: 'tmeta' }, new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }))];
  out.push(...group('Em andamento', doing, m), ...group('A fazer hoje', todo, m), ...group('Depois', later, m), ...group('Concluídas', done, m));
  if (soon.length) out.push(el('h2', {}, 'Próximos prazos'), ...soon.map(k => el('div', { class: 'card' }, el('b', {}, k.title), el('div', { class: 'tmeta' }, fmtDay(k.date)))));
  if (!mine.length) out.push(el('div', { class: 'empty' }, snap ? 'Nada para hoje ainda. Escreva acima e toque em +.' : 'Esperando o Memento do PC enviar os dados…'));
  return out;
}
// "Para fazer": ideas and tasks for any time or any other day.
function viewTodo(m) {
  const today = todayKey();
  const open = m.tasks.filter(t => !t.done && t.date !== today && t.status !== 'doing');
  const groups = {};
  for (const t of open) (groups[t.date || ''] ||= []).push(t);
  const keys = Object.keys(groups).sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)));
  const out = [];
  for (const k of keys) out.push(...group(fmtDay(k), groups[k].sort(byOrder), m));
  return out.length ? out : [el('div', { class: 'empty' }, 'Nada por aqui. Anote uma ideia acima e toque em +.')];
}
function viewClients(m) {
  if (openClient) {
    const c = m.clients.find(x => x.id === openClient);
    const list = m.tasks.filter(t => t.clientId === openClient && !t.done);
    return [el('button', { class: 'back', onclick: () => { openClient = ''; render(); } }, '‹ Clientes'), el('h1', {}, (c?.emoji || '') + ' ' + (c?.name || '')), c?.last ? el('div', { class: 'tmeta' }, 'Última atualização enviada: ' + fmtDay(c.last)) : null, ...group('Tarefas abertas', list, m)];
  }
  if (!m.clients.length) return [el('div', { class: 'empty' }, 'Nenhum cliente.')];
  return m.clients.map(c => {
    const n = m.tasks.filter(t => t.clientId === c.id && !t.done).length;
    return el('div', { class: 'row', onclick: () => { openClient = c.id; render(); } }, el('span', { class: 'cbadge' }, c.emoji || '👤'),
      el('div', { class: 'tmain' }, el('div', { class: 'ttitle' }, c.name), el('div', { class: 'tmeta' }, `${n} aberta${n === 1 ? '' : 's'}` + (c.last ? ' · atualização ' + fmtDay(c.last) : ''))));
  });
}
function viewNotes(m) {
  if (!m.channels) return [el('div', { class: 'empty' }, 'As notas não estão sendo enviadas. No Memento do PC, ligue “Incluir notas” em Settings › Phone sync.')];
  if (openChannel) {
    const ch = m.channels.find(c => c.id === openChannel);
    if (!ch) { openChannel = ''; return viewNotes(m); }
    const ta = el('textarea', { placeholder: 'Escrever uma nota…', value: noteDraft });
    ta.addEventListener('input', () => { noteDraft = ta.value; });
    const notes = [...ch.notes].sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.created - a.created));
    return [el('button', { class: 'back', onclick: () => { openChannel = ''; render(); } }, '‹ Notas'), el('h1', {}, '# ' + ch.name),
      el('div', { class: 'field' }, ta, el('div', { style: { height: '8px' } }), el('button', { class: 'btn', onclick: () => { const text = noteDraft.trim(); if (!text) return; noteDraft = ''; sendOp({ t: 'note.add', channelId: ch.id, text }); } }, 'Adicionar nota')),
      ...notes.map(n => el('div', { class: 'card' }, el('div', { class: 'pre', style: { color: 'var(--text)' } }, (n.pinned ? '📌 ' : '') + n.text), el('div', { class: 'tmeta' }, new Date(n.created).toLocaleString('pt-BR'))))];
  }
  return m.channels.map(c => el('div', { class: 'row', onclick: () => { openChannel = c.id; render(); } }, el('div', { class: 'tmain' }, el('div', { class: 'ttitle' }, '# ' + c.name), el('div', { class: 'tmeta' }, `${c.notes.length} nota${c.notes.length === 1 ? '' : 's'}`))));
}
function viewPrompts(m) {
  if (!m.prompts.length) return [el('div', { class: 'empty' }, 'Nenhum prompt salvo no Memento.')];
  return m.prompts.map(p => el('div', { class: 'card' },
    el('div', { style: { display: 'flex', gap: '8px', alignItems: 'center' } }, el('b', { style: { flex: 1 } }, p.title), p.project ? el('span', { class: 'tmeta' }, p.project) : null,
      el('button', { class: 'btn sec', onclick: async () => { try { await navigator.clipboard.writeText(p.text); toast('Prompt copiado'); } catch { toast('Não consegui copiar'); } } }, 'Copiar')),
    el('div', { class: 'pre', style: { maxHeight: expanded.has(p.id) ? 'none' : '4.4em', marginTop: '8px' }, onclick: () => { expanded.has(p.id) ? expanded.delete(p.id) : expanded.add(p.id); render(); } }, p.text)));
}

// ------------------------------------------------------------- sheets
function sheetView(m) {
  if (!sheet) return null;
  const close = () => { sheet = null; render(); };
  const bg = (kids) => el('div', { class: 'sheet-bg', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, el('div', { class: 'sheet' }, kids));
  if (sheet.type === 'task') {
    const t = m.tasks.find(x => x.id === sheet.id);
    if (!t) { sheet = null; return null; }
    const act = (label, op, cls) => el('button', { class: 'btn ' + (cls || 'sec'), onclick: () => { sendOp({ ...op, id: t.id }); close(); } }, label);
    const date = el('input', { type: 'date', value: t.date || '' });
    date.addEventListener('change', () => { sendOp({ t: 'task.date', id: t.id, date: date.value }); close(); });
    return bg([el('h3', {}, t.title),
      el('div', { class: 'chips' }, act('Em andamento', { t: 'task.status', status: 'doing' }), act('A fazer', { t: 'task.status', status: 'todo' }), act('Depois', { t: 'task.status', status: 'later' }), act(t.done ? 'Reabrir' : 'Concluir', { t: 'task.done', done: !t.done }, 'btn')),
      el('div', { class: 'chips' }, act('Hoje', { t: 'task.date', date: todayKey() }), act('Amanhã', { t: 'task.date', date: addDays(todayKey(), 1) }), act('Qualquer hora', { t: 'task.date', date: '' })),
      el('div', { class: 'field' }, el('label', {}, 'Escolher outro dia'), date),
      el('button', { class: 'btn sec', style: { width: '100%' }, onclick: close }, 'Fechar')]);
  }
  if (sheet.type === 'add') {
    // Quick capture: type, then one tap on when. That is all.
    const text = el('textarea', { placeholder: 'Uma ideia, uma coisa para fazer…', value: sheet.text || '', style: { minHeight: '110px' } });
    const who = el('select', {}, el('option', { value: '' }, 'Sem cliente'), m.clients.map(c => el('option', { value: c.id }, (c.emoji ? c.emoji + ' ' : '') + c.name)));
    const save = (date) => { if (!addIdea(text.value, date, who.value)) { text.focus(); return; } sheet = null; render(); toast('Anotado ✓'); };
    const day = el('input', { type: 'date' });
    day.addEventListener('change', () => { if (day.value) save(day.value); });
    setTimeout(() => text.focus(), 60);
    return bg([el('h3', {}, 'Anotar'), el('div', { class: 'field' }, text),
      el('div', { class: 'tmeta' }, 'Toque em quando fazer:'),
      el('div', { class: 'chips' },
        el('button', { class: 'btn', onclick: () => save(todayKey()) }, 'Hoje'),
        el('button', { class: 'btn sec', onclick: () => save(addDays(todayKey(), 1)) }, 'Amanhã'),
        el('button', { class: 'btn sec', onclick: () => save('') }, 'Qualquer hora')),
      el('div', { class: 'field' }, el('label', {}, 'Ou escolha um dia'), day),
      el('div', { class: 'field' }, el('label', {}, 'Cliente (opcional)'), who),
      el('button', { class: 'btn sec', style: { width: '100%' }, onclick: close }, 'Cancelar')]);
  }
  return null;
}

// ------------------------------------------------------------- shell
function buildShell() {
  const quick = el('input', { placeholder: '', enterkeyhint: 'send', autocomplete: 'off', autocapitalize: 'sentences' });
  const send = () => { const v = quick.value.trim(); if (!v) return; quick.value = ''; addIdea(v, tab === 'today' ? todayKey() : '', ''); };
  quick.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  const quickbar = el('div', { class: 'quickbar' }, quick, el('button', { class: 'btn', 'aria-label': 'Adicionar', onclick: send }, '+'));
  shell = { head: el('header'), quick, quickbar, list: el('div', { id: 'list' }), nav: el('nav'), sheet: el('div'),
    fab: el('button', { class: 'fab', 'aria-label': 'Anotar ideia', onclick: () => { sheet = { type: 'add' }; render(); } }, '✎') };
  shell.main = el('main', {}, quickbar, shell.list);
  app.replaceChildren(shell.head, shell.main, shell.fab, shell.nav, shell.sheet);
}
function render() {
  if (!sb) return;
  if (!shell) buildShell();
  const a = document.activeElement;
  if (a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName) && (shell.list.contains(a) || shell.sheet.contains(a))) { dirty = true; return; }   // don't interrupt typing
  dirty = false;
  const m = model();
  const tabs = [['today', '☀️', 'Hoje'], ['todo', '📝', 'Para fazer'], ['clients', '👤', 'Clientes'], ['prompts', '💬', 'Prompts']];
  if (m.channels) tabs.splice(3, 0, ['notes', '🗒️', 'Notas']);
  if (!tabs.some(t => t[0] === tab)) tab = 'today';
  const views = { today: viewToday, todo: viewTodo, clients: viewClients, notes: viewNotes, prompts: viewPrompts };
  const stamp = snapAt ? new Date(snapAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
  shell.head.replaceChildren(el('h1', {}, m.name || 'Memento'),
    el('span', { class: 'pill' + (live ? ' on' : '') }, (live ? '● ao vivo' : '○ offline') + (stamp ? ' · PC ' + stamp : '') + (pending.length || queue.length ? ' · enviando…' : '')));
  const quickOn = tab === 'today' || tab === 'todo';
  shell.quickbar.style.display = quickOn ? 'flex' : 'none';
  shell.quick.placeholder = tab === 'today' ? 'Adicionar para hoje…' : 'Anotar ideia ou coisa para fazer…';
  shell.fab.style.display = quickOn ? 'none' : 'block';
  const scroll = shell.main.scrollTop;
  shell.list.replaceChildren(...(loadErr ? [el('div', { class: 'err' }, loadErr)] : []), ...views[tab](m));
  shell.main.scrollTop = scroll;
  shell.nav.replaceChildren(...tabs.map(([k, icon, label]) => el('button', { class: tab === k ? 'on' : '', onclick: () => { tab = k; openChannel = ''; openClient = ''; render(); } }, el('span', {}, icon), label)));
  shell.sheet.replaceChildren(...[sheetView(m)].filter(Boolean));
}
document.addEventListener('focusout', () => { setTimeout(() => { if (dirty) render(); }, 150); });

// The widget, the quick-settings tile, the icon shortcut and Share all open the quick-note box.
// The Android side leaves the text (if any) waiting; here we pick it up.
async function openFromLaunch() {
  try {
    const r = await Capacitor.registerPlugin('Memento').takeLaunch();
    if (r && r.has) { sheet = { type: 'add', text: r.text || '' }; render(); }
  } catch { /* not running inside the Android app */ }
}
async function start() {
  await loadAll();
  subscribe();
  render();
  await openFromLaunch();
}
async function boot() {
  window.addEventListener('mementolaunch', () => { openFromLaunch(); });
  window.addEventListener('online', () => { flushQueue().then(loadAll); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && sb) loadAll(); });
  setInterval(() => { if (sb && !document.hidden) loadAll(); }, 30000);
  const url = LS.get('url'), key = LS.get('key');
  if (!url || !key || !window.supabase) return showLogin(!window.supabase ? 'Sem internet para carregar o app.' : '');
  sb = supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'memento-auth' } });
  const { data } = await sb.auth.getSession();
  if (!data.session) { sb = null; return showLogin(); }
  start();
}
boot();
