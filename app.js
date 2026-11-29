const ICONS = {
 "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
 "week": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 10h18M8 2v4M16 2v4M9 10v12M15 10v12\"/>",
 "inbox": "<path d=\"M22 12h-6l-2 3h-4l-2-3H2\"/><path d=\"M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1Z\"/>",
 "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8\"/>",
 "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>",
 "book": "<path d=\"M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z\"/><path d=\"M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5\"/>",
 "hash": "<path d=\"M4 9h16M4 15h16M10 3 8 21M16 3l-2 18\"/>",
 "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
 "check": "<path d=\"M20 6 9 17l-5-5\"/>",
 "plus": "<path d=\"M12 5v14M5 12h14\"/>",
 "edit": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"/>",
 "trash": "<path d=\"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>",
 "copy": "<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>",
 "star": "<path d=\"m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z\"/>",
 "pin": "<path d=\"M12 17v5\"/><path d=\"M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>",
 "chevRight": "<path d=\"m9 18 6-6-6-6\"/>",
 "chevLeft": "<path d=\"m15 18-6-6 6-6\"/>",
 "chevDown": "<path d=\"m6 9 6 6 6-6\"/>",
 "x": "<path d=\"M18 6 6 18M6 6l12 12\"/>",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>",
 "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
 "calendar": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>",
 "flag": "<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7\"/>",
 "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>",
 "zap": "<path d=\"M13 2 3 14h9l-1 8 10-12h-9z\"/>",
 "repeat": "<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>",
 "heart": "<path d=\"M12 20.5s-8-4.6-8-10.3A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.3-8 10.3Z\"/>",
 "more": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>",
 "file": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 2v6h6\"/>",
 "link": "<path d=\"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7\"/><path d=\"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7\"/>"
};
'use strict';
// Memento on the phone. Same icons as the PC. Shows the copy of Memento that your PC keeps in your Supabase
// project, live, and sends what you do here (tasks, focus, clients, notes, prompts) to the PC.
const $ = (s, r = document) => r.querySelector(s);
function ic(name, size = 20, sw = 2) {
  const s = document.createElement('span');
  s.className = 'ic';
  s.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
  return s;
}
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
const isNative = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
const Native = isNative ? Capacitor.registerPlugin('Memento') : null;

let sb = null, snap = null, snapAt = '', pending = [], live = false, tab = 'today', sheet = null, dirty = false, shell = null, email = '';
let queue = []; try { queue = JSON.parse(LS.get('queue') || '[]'); } catch { queue = []; }
let openChannel = '', openClient = '', loadErr = '', noteDraft = '', lastFocusSig = null;
const acked = new Set(), expanded = new Set();
const app = $('#app');
const TABS = [['today', 'sun', 'Hoje'], ['week', 'week', 'Semana'], ['todo', 'inbox', 'Inbox'], ['focus', 'target', 'Foco'], ['clients', 'users', 'Clientes'], ['notes', 'hash', 'Notas'], ['prompts', 'book', 'Prompts']];

// ------------------------------------------------------------- data
function model() {
  const m = snap ? JSON.parse(JSON.stringify(snap)) : { tasks: [], clients: [], prompts: [], marks: [], today: todayKey(), colors: {} };
  m.focus ||= []; m.prompts ||= []; m.marks ||= [];
  [...pending.map(p => p.op), ...queue].forEach((op, i) => {
    const t = m.tasks.find(x => x.id === op.id);
    const ch = (m.channels || []).find(x => x.id === op.channelId);
    switch (op.t) {
      case 'task.add': m.tasks.push({ id: 'tmp-' + i, title: op.title, status: 'todo', done: false, date: op.date || '', clientId: op.clientId || '', goal: false, order: null, est: 0 }); break;
      case 'task.done': if (t) { t.done = !!op.done; if (!op.done && t.status === 'later') t.status = 'todo'; } break;
      case 'task.status': if (t) t.status = op.status; break;
      case 'task.date': if (t) t.date = op.date || ''; break;
      case 'task.edit': if (t) { if (op.title) t.title = op.title; if ('clientId' in op) t.clientId = op.clientId; } break;
      case 'task.goal': if (t) t.goal = !!op.goal; break;
      case 'task.delete': m.tasks = m.tasks.filter(x => x.id !== op.id); break;
      case 'client.update': { const c = m.clients.find(x => x.id === op.id); if (c) c.last = todayKey(); break; }
      case 'focus.add': m.focus.push({ id: 'tmp-' + i, text: op.text, done: false }); break;
      case 'focus.toggle': { const f = m.focus.find(x => x.id === op.id); if (f) f.done = !!op.done; break; }
      case 'focus.remove': m.focus = m.focus.filter(x => x.id !== op.id); break;
      case 'prompt.add': m.prompts.unshift({ id: 'tmp-' + i, title: op.title || 'Prompt', project: op.project || '', text: op.text || '' }); break;
      case 'prompt.edit': { const p = m.prompts.find(x => x.id === op.id); if (p) { if (op.title) p.title = op.title; if (typeof op.text === 'string') p.text = op.text; if (typeof op.project === 'string') p.project = op.project; } break; }
      case 'prompt.delete': m.prompts = m.prompts.filter(x => x.id !== op.id); break;
      case 'note.add': if (ch) ch.notes.push({ id: 'tmp-' + i, text: op.text, created: Date.now(), pinned: false }); break;
      case 'note.edit': { const n = ch && ch.notes.find(x => x.id === op.id); if (n) n.text = op.text; break; }
      case 'note.delete': if (ch) ch.notes = ch.notes.filter(x => x.id !== op.id); break;
    }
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
// Quick note pinned to Focus: it shows up in the fixed "Foco agora" notification.
function addFocus(text) {
  const t = String(text || '').trim().replace(/\s*\n\s*/g, ' ').slice(0, 300);
  if (!t) return false;
  sendOp({ t: 'focus.add', text: t });
  return true;
}
// What you need to focus on also lives in the notification panel (pull the top bar down).
function syncFocus(m) {
  if (!Native) return;
  const items = LS.get('focusNotif') === '0' ? [] : m.focus.filter(f => !f.done).map(f => f.text);
  const sig = JSON.stringify(items);
  if (sig === lastFocusSig) return;
  lastFocusSig = sig;
  Native.setFocus({ items }).catch(() => {});
}

// ------------------------------------------------------------- login
function showLogin(msg) {
  const url = el('input', { value: LS.get('url'), placeholder: 'https://xxxxxxxx.supabase.co', autocapitalize: 'off', spellcheck: 'false' });
  const key = el('input', { value: LS.get('key'), placeholder: 'chave anon public (eyJ…)', autocapitalize: 'off', spellcheck: 'false' });
  const mail = el('input', { value: LS.get('email'), type: 'email', placeholder: 'email', autocapitalize: 'off' });
  const pass = el('input', { type: 'password', placeholder: 'senha' });
  const err = el('div', { class: 'err' }, msg || '');
  const go = el('button', { class: 'btn', style: { width: '100%' }, onclick: async () => {
    err.textContent = ''; go.disabled = true;
    try {
      if (!window.supabase) throw new Error('Biblioteca de sincronização não carregou.');
      LS.set('url', url.value.trim().replace(/\/+$/, '')); LS.set('key', key.value.trim()); LS.set('email', mail.value.trim());
      sb = supabase.createClient(LS.get('url'), LS.get('key'), { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'memento-auth' } });
      const { error } = await sb.auth.signInWithPassword({ email: mail.value.trim(), password: pass.value });
      if (error) throw error;
      email = mail.value.trim();
      await start();
    } catch (e) { err.textContent = e.message || String(e); sb = null; }
    go.disabled = false;
  } }, 'Entrar');
  const f = (label, input) => el('div', { class: 'field' }, el('label', {}, label), input);
  shell = null;
  app.replaceChildren(el('div', { class: 'login' }, el('h1', {}, 'Memento'), el('p', { class: 'pill' }, 'Entre com a mesma conta do Supabase que você conectou no Memento do PC.'),
    f('URL do projeto', url), f('Chave anon public', key), f('Email', mail), f('Senha', pass), err, go));
}

// ------------------------------------------------------------- lists
const byOrder = (a, b) => (a.order ?? 1e9) - (b.order ?? 1e9);
function metaLine(parts) {
  const items = parts.filter(Boolean);
  return items.length ? el('div', { class: 'tmeta' }, items.map((p, i) => el('span', { class: 'mi' }, p.icon ? ic(p.icon, 12) : null, p.text, i < items.length - 1 ? ' ' : ''))) : null;
}
function taskRow(t, m) {
  const cl = m.clients.find(c => c.id === t.clientId);
  const meta = metaLine([
    t.start ? { icon: 'clock', text: t.start + (t.end ? '–' + t.end : '') } : null,
    cl && !cl.emoji ? { icon: 'user', text: cl.name } : null,
    t.est ? { text: t.est + ' min' } : null,
    t.due ? { icon: 'flag', text: 'prazo ' + fmtDay(t.due) } : null
  ]);
  return el('div', { class: 'row' + (t.done ? ' done' : '') + (t.goal ? ' goal' : '') },
    el('button', { class: 'check' + (t.done ? ' on' : ''), 'aria-label': 'Concluir', onclick: () => sendOp({ t: 'task.done', id: t.id, done: !t.done }) }, t.done ? ic('check', 16, 3) : null),
    cl && cl.emoji ? el('span', { class: 'cbadge', title: cl.name }, cl.emoji) : null,
    el('div', { class: 'tmain', onclick: () => { sheet = { type: 'task', id: t.id }; render(); } },
      el('div', { class: 'ttitle' }, t.goal ? el('span', { class: 'star' }, ic('star', 14)) : null, t.title), meta));
}
function group(title, list, m) { return list.length ? [el('h2', {}, `${title} · ${list.length}`), ...list.map(t => taskRow(t, m))] : []; }
const empty = (txt) => el('div', { class: 'empty' }, txt);

function viewToday(m) {
  const today = todayKey();
  const mine = m.tasks.filter(t => t.date === today || (!t.done && t.status === 'doing'));
  const open = mine.filter(t => !t.done);
  const doing = open.filter(t => t.status === 'doing').sort(byOrder), todo = open.filter(t => t.status !== 'doing' && t.status !== 'later').sort(byOrder);
  const later = open.filter(t => t.status === 'later'), done = mine.filter(t => t.done);
  const soon = m.marks.filter(k => k.date <= addDays(today, 7)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  const out = [el('div', { class: 'tmeta' }, new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }))];
  const f = m.focus.filter(x => !x.done);
  if (f.length) out.push(el('div', { class: 'focusbox', onclick: () => { tab = 'focus'; render(); } }, el('div', { class: 'fh' }, ic('target', 16), 'Foco'), ...f.slice(0, 3).map(x => el('div', { class: 'fl' }, x.text)), f.length > 3 ? el('div', { class: 'tmeta' }, `+${f.length - 3}`) : null));
  out.push(...group('Em andamento', doing, m), ...group('A fazer hoje', todo, m), ...group('Depois', later, m), ...group('Concluídas', done, m));
  if (soon.length) out.push(el('h2', {}, 'Próximos prazos'), ...soon.map(k => el('div', { class: 'card' }, el('div', { class: 'ttitle' }, ic('flag', 14), ' ', k.title), el('div', { class: 'tmeta' }, fmtDay(k.date)))));
  if (!mine.length) out.push(empty(snap ? 'Nada para hoje ainda. Escreva acima e toque em +.' : 'Esperando o Memento do PC enviar os dados…'));
  return out;
}
function viewWeek(m) {
  const today = todayKey(), out = [];
  for (let i = 0; i < 7; i++) {
    const k = addDays(today, i);
    const list = m.tasks.filter(t => t.date === k).sort((a, b) => (Number(a.done) - Number(b.done)) || byOrder(a, b));
    const marks = m.marks.filter(x => x.date === k);
    out.push(el('div', { class: 'dayhead' }, el('h2', {}, fmtDay(k)), el('button', { class: 'icon-btn', 'aria-label': 'Adicionar neste dia', onclick: () => { sheet = { type: 'add', date: k }; render(); } }, ic('plus', 20))));
    marks.forEach(x => out.push(el('div', { class: 'card' }, ic('flag', 14), ' ', x.title)));
    if (!list.length && !marks.length) out.push(el('div', { class: 'tmeta pad' }, 'Livre'));
    out.push(...list.map(t => taskRow(t, m)));
  }
  return out;
}
// Inbox: ideas and tasks for any time or any other day.
function viewTodo(m) {
  const today = todayKey();
  const open = m.tasks.filter(t => !t.done && t.date !== today && t.status !== 'doing' && !(t.date && t.date < today));
  const groups = {};
  for (const t of open) (groups[t.date || ''] ||= []).push(t);
  const keys = Object.keys(groups).sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)));
  const out = [];
  for (const k of keys) out.push(...group(fmtDay(k), groups[k].sort(byOrder), m));
  return out.length ? out : [empty('Nada por aqui. Anote uma ideia acima e toque em +.')];
}
function viewFocus(m) {
  const open = m.focus.filter(f => !f.done), done = m.focus.filter(f => f.done);
  const row = (f) => el('div', { class: 'row' + (f.done ? ' done' : '') },
    el('button', { class: 'check' + (f.done ? ' on' : ''), onclick: () => sendOp({ t: 'focus.toggle', id: f.id, done: !f.done }) }, f.done ? ic('check', 16, 3) : null),
    el('div', { class: 'tmain' }, el('div', { class: 'ttitle' }, f.text)),
    el('button', { class: 'icon-btn', 'aria-label': 'Remover', onclick: () => sendOp({ t: 'focus.remove', id: f.id }) }, ic('x', 18)));
  const out = [el('div', { class: 'hint' }, 'Escreva aqui no que você precisa focar. Aparece também no PC e fica na notificação do celular (puxe a barra de cima).')];
  out.push(...open.map(row));
  if (!open.length) out.push(empty('Nada no foco agora.'));
  if (done.length) out.push(el('h2', {}, `Concluídos · ${done.length}`), ...done.map(row));
  return out;
}
function viewClients(m) {
  if (openClient) {
    const c = m.clients.find(x => x.id === openClient);
    if (!c) { openClient = ''; return viewClients(m); }
    const list = m.tasks.filter(t => t.clientId === openClient && !t.done);
    const sentToday = c.last === todayKey();
    return [el('button', { class: 'back', onclick: () => { openClient = ''; render(); } }, ic('chevLeft', 18), ' Clientes'),
      el('div', { class: 'chead' }, el('span', { class: 'cbadge big' }, c.emoji || ''), el('h1', {}, c.name)),
      el('div', { class: 'tmeta pad' }, c.last ? 'Última atualização enviada: ' + fmtDay(c.last) : 'Nenhuma atualização registrada'),
      el('div', { class: 'two' },
        el('button', { class: 'btn' + (sentToday ? ' sec' : ''), onclick: () => { if (!sentToday) { sendOp({ t: 'client.update', id: c.id }); toast('Atualização de hoje registrada'); } } }, ic('check', 16, 3), sentToday ? ' Enviada hoje' : ' Enviei atualização hoje'),
        el('button', { class: 'btn sec', onclick: () => { sheet = { type: 'add', clientId: c.id }; render(); } }, ic('plus', 16, 3), ' Tarefa')),
      ...group('Tarefas abertas', list, m)];
  }
  if (!m.clients.length) return [empty('Nenhum cliente.')];
  return m.clients.map(c => {
    const n = m.tasks.filter(t => t.clientId === c.id && !t.done).length;
    return el('div', { class: 'row', onclick: () => { openClient = c.id; render(); } }, el('span', { class: 'cbadge' }, c.emoji || ''),
      el('div', { class: 'tmain' }, el('div', { class: 'ttitle' }, c.name), el('div', { class: 'tmeta' }, `${n} aberta${n === 1 ? '' : 's'}` + (c.last ? ' · atualização ' + fmtDay(c.last) : ''))), ic('chevRight', 18));
  });
}
function viewNotes(m) {
  if (!m.channels) return [empty('As notas não estão sendo enviadas. No Memento do PC, ligue “Incluir notas” em Settings › Phone sync.')];
  if (openChannel) {
    const ch = m.channels.find(c => c.id === openChannel);
    if (!ch) { openChannel = ''; return viewNotes(m); }
    const ta = el('textarea', { placeholder: 'Escrever uma nota…', value: noteDraft });
    ta.addEventListener('input', () => { noteDraft = ta.value; });
    const notes = [...ch.notes].sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.created - a.created));
    return [el('button', { class: 'back', onclick: () => { openChannel = ''; render(); } }, ic('chevLeft', 18), ' Notas'), el('h1', {}, '# ' + ch.name),
      el('div', { class: 'field' }, ta, el('div', { style: { height: '8px' } }), el('button', { class: 'btn', onclick: () => { const text = noteDraft.trim(); if (!text) return; noteDraft = ''; sendOp({ t: 'note.add', channelId: ch.id, text }); } }, 'Adicionar nota')),
      ...notes.map(n => el('div', { class: 'card', onclick: () => { sheet = { type: 'note', channelId: ch.id, id: n.id }; render(); } },
        el('div', { class: 'pre', style: { color: 'var(--text)', maxHeight: '9em' } }, n.text), el('div', { class: 'tmeta' }, (n.pinned ? 'fixada · ' : '') + new Date(n.created).toLocaleString('pt-BR'))))];
  }
  return m.channels.map(c => el('div', { class: 'row', onclick: () => { openChannel = c.id; render(); } }, ic('hash', 18),
    el('div', { class: 'tmain' }, el('div', { class: 'ttitle' }, c.name), el('div', { class: 'tmeta' }, `${c.notes.length} nota${c.notes.length === 1 ? '' : 's'}`)), ic('chevRight', 18)));
}
function viewPrompts(m) {
  const out = [el('button', { class: 'btn', style: { width: '100%', marginBottom: '10px' }, onclick: () => { sheet = { type: 'prompt' }; render(); } }, ic('plus', 16, 3), ' Novo prompt')];
  if (!m.prompts.length) return [...out, empty('Nenhum prompt salvo.')];
  return [...out, ...m.prompts.map(p => el('div', { class: 'card' },
    el('div', { class: 'phead' }, el('b', { class: 'tmain' }, p.title), p.project ? el('span', { class: 'tmeta' }, p.project) : null,
      el('button', { class: 'icon-btn', 'aria-label': 'Copiar', onclick: async () => { try { await navigator.clipboard.writeText(p.text); toast('Prompt copiado'); } catch { toast('Não consegui copiar'); } } }, ic('copy', 18)),
      el('button', { class: 'icon-btn', 'aria-label': 'Editar', onclick: () => { sheet = { type: 'prompt', id: p.id }; render(); } }, ic('edit', 18))),
    el('div', { class: 'pre', style: { maxHeight: expanded.has(p.id) ? 'none' : '4.4em', marginTop: '8px' }, onclick: () => { expanded.has(p.id) ? expanded.delete(p.id) : expanded.add(p.id); render(); } }, p.text)))];
}

// ------------------------------------------------------------- sheets
function sheetView(m) {
  if (!sheet) return null;
  const close = () => { sheet = null; render(); };
  const bg = (kids) => el('div', { class: 'sheet-bg', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, el('div', { class: 'sheet' }, kids));
  const seg = (label, on, fn) => el('button', { class: 'btn ' + (on ? '' : 'sec'), onclick: fn }, label);
  const clientSelect = (value) => el('select', {}, el('option', { value: '' }, 'Sem cliente'), m.clients.map(c => { const o = el('option', { value: c.id }, (c.emoji ? c.emoji + ' ' : '') + c.name); if (c.id === value) o.selected = true; return o; }));

  if (sheet.type === 'task') {
    const t = m.tasks.find(x => x.id === sheet.id);
    if (!t) { sheet = null; return null; }
    const title = el('input', { value: t.title, 'aria-label': 'Título' });
    title.addEventListener('change', () => { const v = title.value.trim(); if (v && v !== t.title) sendOp({ t: 'task.edit', id: t.id, title: v }); });
    const who = clientSelect(t.clientId);
    who.addEventListener('change', () => sendOp({ t: 'task.edit', id: t.id, clientId: who.value }));
    const date = el('input', { type: 'date', value: t.date || '' });
    date.addEventListener('change', () => { sendOp({ t: 'task.date', id: t.id, date: date.value }); close(); });
    const set = (op) => { sendOp({ ...op, id: t.id }); close(); };
    return bg([el('div', { class: 'field' }, title),
      el('div', { class: 'chips' }, seg('Em andamento', t.status === 'doing', () => set({ t: 'task.status', status: 'doing' })), seg('A fazer', t.status === 'todo' || !t.status, () => set({ t: 'task.status', status: 'todo' })), seg('Depois', t.status === 'later', () => set({ t: 'task.status', status: 'later' })),
        el('button', { class: 'btn', onclick: () => set({ t: 'task.done', done: !t.done }) }, ic('check', 16, 3), t.done ? ' Reabrir' : ' Concluir')),
      el('button', { class: 'btn ' + (t.goal ? '' : 'sec'), style: { width: '100%', marginBottom: '10px' }, onclick: () => set({ t: 'task.goal', goal: !t.goal }) }, ic('star', 16), t.goal ? ' Meta de hoje (tirar)' : ' Tornar meta de hoje'),
      el('div', { class: 'chips' }, seg('Hoje', t.date === todayKey(), () => set({ t: 'task.date', date: todayKey() })), seg('Amanhã', t.date === addDays(todayKey(), 1), () => set({ t: 'task.date', date: addDays(todayKey(), 1) })), seg('Qualquer hora', !t.date, () => set({ t: 'task.date', date: '' }))),
      el('div', { class: 'field' }, el('label', {}, 'Escolher outro dia'), date),
      el('div', { class: 'field' }, el('label', {}, 'Cliente'), who),
      el('div', { class: 'two' },
        el('button', { class: 'btn danger', onclick: () => { if (confirm('Excluir esta tarefa? Ela vai para a Lixeira do Memento no PC.')) set({ t: 'task.delete' }); } }, ic('trash', 16), ' Excluir'),
        el('button', { class: 'btn sec', onclick: close }, 'Fechar'))]);
  }
  if (sheet.type === 'add') {
    // Quick capture: type, then one tap on when.
    const text = el('textarea', { placeholder: 'Uma ideia, uma coisa para fazer…', value: sheet.text || '', style: { minHeight: '110px' } });
    const who = clientSelect(sheet.clientId || '');
    const save = (date) => { if (!addIdea(text.value, date, who.value)) { text.focus(); return; } sheet = null; render(); toast('Anotado'); };
    const day = el('input', { type: 'date' });
    day.addEventListener('change', () => { if (day.value) save(day.value); });
    setTimeout(() => text.focus(), 60);
    return bg([el('h3', {}, 'Anotar'), el('div', { class: 'field' }, text),
      el('div', { class: 'tmeta' }, 'Toque em quando fazer:'),
      el('div', { class: 'chips' },
        el('button', { class: 'btn' + (sheet.date && sheet.date !== todayKey() ? ' sec' : ''), onclick: () => save(todayKey()) }, 'Hoje'),
        el('button', { class: 'btn sec', onclick: () => save(addDays(todayKey(), 1)) }, 'Amanhã'),
        el('button', { class: 'btn sec', onclick: () => save('') }, 'Qualquer hora'),
        sheet.date && sheet.date !== todayKey() && sheet.date !== addDays(todayKey(), 1) ? el('button', { class: 'btn', onclick: () => save(sheet.date) }, fmtDay(sheet.date)) : null),
      el('button', { class: 'btn', style: { width: '100%', margin: '8px 0' }, onclick: () => { if (!addFocus(text.value)) { text.focus(); return; } sheet = null; render(); toast('Fixado no Foco'); } }, ic('target', 16), ' Fixar na notificação (Foco)'),
      el('div', { class: 'field' }, el('label', {}, 'Ou escolha um dia'), day),
      el('div', { class: 'field' }, el('label', {}, 'Cliente (opcional)'), who),
      el('button', { class: 'btn sec', style: { width: '100%' }, onclick: close }, 'Cancelar')]);
  }
  if (sheet.type === 'note') {
    const ch = (m.channels || []).find(c => c.id === sheet.channelId);
    const n = ch && ch.notes.find(x => x.id === sheet.id);
    if (!n) { sheet = null; return null; }
    const ta = el('textarea', { value: n.text, style: { minHeight: '40vh' } });
    return bg([el('h3', {}, '# ' + ch.name), el('div', { class: 'field' }, ta),
      el('div', { class: 'two' },
        el('button', { class: 'btn', onclick: () => { const v = ta.value.trim(); if (v && v !== n.text) sendOp({ t: 'note.edit', channelId: ch.id, id: n.id, text: v }); close(); } }, 'Salvar'),
        el('button', { class: 'btn danger', onclick: () => { if (confirm('Excluir esta nota? Ela vai para a Lixeira do Memento no PC.')) { sendOp({ t: 'note.delete', channelId: ch.id, id: n.id }); close(); } } }, ic('trash', 16), ' Excluir')),
      el('button', { class: 'btn sec', style: { width: '100%', marginTop: '8px' }, onclick: close }, 'Fechar')]);
  }
  if (sheet.type === 'prompt') {
    const p = sheet.id ? m.prompts.find(x => x.id === sheet.id) : null;
    const title = el('input', { value: p ? p.title : '', placeholder: 'Nome do prompt' });
    const project = el('input', { value: p ? p.project : '', placeholder: 'Projeto (opcional)' });
    const text = el('textarea', { value: p ? p.text : '', placeholder: 'Escreva ou cole o prompt…', style: { minHeight: '40vh' } });
    return bg([el('h3', {}, p ? 'Editar prompt' : 'Novo prompt'), el('div', { class: 'field' }, title), el('div', { class: 'field' }, project), el('div', { class: 'field' }, text),
      el('div', { class: 'two' },
        el('button', { class: 'btn', onclick: () => {
          if (!title.value.trim() && !text.value.trim()) return;
          if (p) sendOp({ t: 'prompt.edit', id: p.id, title: title.value, project: project.value, text: text.value });
          else sendOp({ t: 'prompt.add', title: title.value, project: project.value, text: text.value });
          close();
        } }, 'Salvar'),
        p ? el('button', { class: 'btn danger', onclick: () => { if (confirm('Excluir este prompt?')) { sendOp({ t: 'prompt.delete', id: p.id }); close(); } } }, ic('trash', 16), ' Excluir') : el('button', { class: 'btn sec', onclick: close }, 'Cancelar')),
      p ? el('button', { class: 'btn sec', style: { width: '100%', marginTop: '8px' }, onclick: close }, 'Fechar') : null]);
  }
  if (sheet.type === 'settings') {
    const stamp = snapAt ? new Date(snapAt).toLocaleString('pt-BR') : '—';
    const notif = el('button', { class: 'btn ' + (LS.get('focusNotif') === '0' ? 'sec' : ''), onclick: () => { LS.set('focusNotif', LS.get('focusNotif') === '0' ? '1' : '0'); lastFocusSig = null; render(); } }, LS.get('focusNotif') === '0' ? 'Foco na notificação: desligado' : 'Foco na notificação: ligado');
    return bg([el('h3', {}, 'Configurações'),
      el('div', { class: 'tmeta pad' }, (email ? email + ' · ' : '') + (live ? 'conectado ao vivo' : 'sem conexão ao vivo')),
      el('div', { class: 'tmeta pad' }, 'Última atualização do PC: ' + stamp),
      isNative ? notif : el('div', { class: 'tmeta pad' }, 'A notificação de foco só existe no app Android.'),
      el('div', { style: { height: '8px' } }),
      el('button', { class: 'btn sec', style: { width: '100%' }, onclick: () => { loadAll(); toast('Atualizando…'); } }, 'Atualizar agora'),
      el('div', { style: { height: '8px' } }),
      el('button', { class: 'btn danger', style: { width: '100%' }, onclick: async () => { if (!confirm('Sair desta conta?')) return; try { await sb.auth.signOut(); } catch { /* offline */ } sb = null; snap = null; pending = []; sheet = null; showLogin(); } }, 'Sair'),
      el('div', { style: { height: '8px' } }),
      el('button', { class: 'btn sec', style: { width: '100%' }, onclick: close }, 'Fechar')]);
  }
  return null;
}

// ------------------------------------------------------------- shell
function buildShell() {
  const quick = el('input', { placeholder: '', enterkeyhint: 'send', autocomplete: 'off', autocapitalize: 'sentences' });
  const send = () => {
    const v = quick.value.trim(); if (!v) return; quick.value = '';
    if (tab === 'focus') sendOp({ t: 'focus.add', text: v });
    else addIdea(v, tab === 'today' ? todayKey() : '', '');
  };
  quick.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  const quickbar = el('div', { class: 'quickbar' }, quick, el('button', { class: 'btn', 'aria-label': 'Adicionar', onclick: send }, ic('plus', 22, 3)));
  shell = { head: el('header'), quick, quickbar, list: el('div', { id: 'list' }), nav: el('nav'), sheet: el('div'),
    fab: el('button', { class: 'fab', 'aria-label': 'Anotar', onclick: () => { sheet = { type: 'add' }; render(); } }, ic('edit', 24)) };
  shell.main = el('main', {}, quickbar, shell.list);
  app.replaceChildren(shell.head, shell.main, shell.fab, shell.nav, shell.sheet);
}
const VIEWS = { today: viewToday, week: viewWeek, todo: viewTodo, focus: viewFocus, clients: viewClients, notes: viewNotes, prompts: viewPrompts };
function render() {
  if (!sb) return;
  if (!shell) buildShell();
  const a = document.activeElement;
  if (a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName) && (shell.list.contains(a) || shell.sheet.contains(a))) { dirty = true; return; }   // don't interrupt typing
  dirty = false;
  const m = model();
  const tabs = TABS.filter(t => t[0] !== 'notes' || m.channels);
  if (!tabs.some(t => t[0] === tab)) tab = 'today';
  const stamp = snapAt ? new Date(snapAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
  shell.head.replaceChildren(el('h1', {}, m.name || 'Memento'),
    el('span', { class: 'pill' + (live ? ' on' : '') }, (live ? 'ao vivo' : 'offline') + (stamp ? ' · PC ' + stamp : '') + (pending.length || queue.length ? ' · enviando…' : '')),
    el('button', { class: 'icon-btn', 'aria-label': 'Configurações', onclick: () => { sheet = { type: 'settings' }; render(); } }, ic('gear', 22)));
  const quickOn = ['today', 'todo', 'focus'].includes(tab);
  shell.quickbar.style.display = quickOn ? 'flex' : 'none';
  shell.quick.placeholder = tab === 'today' ? 'Adicionar para hoje…' : tab === 'focus' ? 'No que preciso focar?' : 'Anotar ideia ou coisa para fazer…';
  shell.fab.style.display = ['week', 'clients'].includes(tab) && !openClient ? 'flex' : 'none';
  const scroll = shell.main.scrollTop;
  shell.list.replaceChildren(...(loadErr ? [el('div', { class: 'err' }, loadErr)] : []), ...VIEWS[tab](m));
  shell.main.scrollTop = scroll;
  shell.nav.replaceChildren(...tabs.map(([k, icon, label]) => el('button', { class: tab === k ? 'on' : '', onclick: () => { tab = k; openChannel = ''; openClient = ''; render(); } }, ic(icon, 22), el('span', {}, label))));
  const on = shell.nav.querySelector('.on'); if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  shell.sheet.replaceChildren(...[sheetView(m)].filter(Boolean));
  syncFocus(m);
}
document.addEventListener('focusout', () => { setTimeout(() => { if (dirty) render(); }, 150); });

// The widget, the quick-settings tile, the icon shortcut and Share all open the quick-note box.
async function openFromLaunch() {
  if (!Native) return;
  try {
    const r = await Native.takeLaunch();
    if (r && r.has) { sheet = { type: 'add', text: r.text || '' }; render(); }
  } catch { /* old build */ }
}
async function start() {
  const s = await sb.auth.getSession(); email = s.data.session?.user?.email || email;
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
  if (!url || !key || !window.supabase) return showLogin(!window.supabase ? 'Biblioteca de sincronização não carregou.' : '');
  sb = supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'memento-auth' } });
  const { data } = await sb.auth.getSession();
  if (!data.session) { sb = null; return showLogin(); }
  start();
}
boot();
