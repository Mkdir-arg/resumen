// Riassunti · stile Verónica — servidor sin dependencias (Node 18+)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY || '';
const PASSWORD = process.env.APP_PASSWORD || '';
const MODEL = process.env.MODEL || 'claude-opus-5-5';
const API_URL = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com') + '/v1/messages';
const MAX_BODY = 400 * 1024;            // una parte del material (~4.500 palabras) entra de sobra
const PROMPT = fs.readFileSync(path.join(__dirname, 'prompt.txt'), 'utf8');
const PUB = path.join(__dirname, 'public');
const SECRET = crypto.createHash('sha256').update('rv|' + PASSWORD + '|' + API_KEY).digest();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon' };

const sign = exp => exp + '.' + crypto.createHmac('sha256', SECRET).update(String(exp)).digest('hex');
function authed(req) {
  const m = /(?:^|;\s*)rv=([^;]+)/.exec(req.headers.cookie || ''); if (!m) return false;
  const [exp, mac] = m[1].split('.');
  if (!exp || !mac || Number(exp) < Date.now()) return false;
  const good = sign(exp).split('.')[1];
  return mac.length === good.length && crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(good));
}
function json(res, code, obj, headers) { res.writeHead(code, { 'Content-Type': 'application/json', ...headers }); res.end(JSON.stringify(obj)); }
function readBody(req) {
  return new Promise((ok, bad) => {
    let n = 0; const parts = [];
    req.on('data', c => { n += c.length; if (n > MAX_BODY) { bad(Object.assign(new Error('demasiado grande'), { code: 413 })); req.destroy(); } else parts.push(c); });
    req.on('end', () => { try { ok(JSON.parse(Buffer.concat(parts).toString('utf8') || '{}')); } catch (e) { bad(Object.assign(e, { code: 400 })); } });
    req.on('error', bad);
  });
}

// freno simple: intentos de contraseña y pedidos de resumen por IP
const hits = new Map();
function limited(key, max, ms) {
  const now = Date.now(), a = (hits.get(key) || []).filter(t => now - t < ms);
  if (a.length >= max) { hits.set(key, a); return true; }
  a.push(now); hits.set(key, a); return false;
}
const ip = req => (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress;

function buildMessage(b) {
  const parte = Math.max(1, b.parte | 0), total = Math.max(1, b.total | 0);
  const titulo = String(b.titulo || '').slice(0, 200), extra = String(b.extra || '').slice(0, 1000);
  const head = parte === 1
    ? (titulo ? `Il titolo del riassunto è: ${titulo}` : 'Scegli tu il titolo dal materiale.')
    : `Questa è la parte ${parte} di ${total} dello stesso materiale: continua il riassunto SENZA riga "title".`;
  const mat = b.prof === 'times'
    ? 'Materia: psicologia dello sviluppo (usa *corsivo* per autori e termini tecnici).'
    : 'Materia: psicologia clinica / psicosomatica / farmacologia (niente corsivo).';
  return `${PROMPT}\n\n${mat}\n${head}${extra ? `\nIndicazioni extra: ${extra}` : ''}\n\nMATERIALE:\n"""\n${String(b.material || '')}\n"""`;
}

async function resumir(req, res) {
  if (!API_KEY) return json(res, 500, { error: 'Falta configurar ANTHROPIC_API_KEY en el servidor.' });
  if (limited('r|' + ip(req), 40, 3600e3)) return json(res, 429, { error: 'Demasiados pedidos: esperá un rato.' });
  const b = await readBody(req);
  if (String(b.material || '').trim().split(/\s+/).length < 30) return json(res, 400, { error: 'Material vacío.' });
  const ac = new AbortController(); res.on('close', () => ac.abort());
  const up = await fetch(API_URL, {
    method: 'POST', signal: ac.signal,
    headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: MODEL, max_tokens: 16000, stream: true, messages: [{ role: 'user', content: buildMessage(b) }] }),
  });
  if (!up.ok) {
    const t = await up.text(); console.error('API', up.status, t.slice(0, 500));
    return json(res, 502, { error: up.status === 401 ? 'La clave de API no es válida.' : up.status === 429 ? 'Claude está ocupado o se llegó al límite: probá en un minuto.' : `Error de la API (${up.status}).` });
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' });
  const dec = new TextDecoder(); let buf = '', stop = '';
  for await (const chunk of up.body) {
    buf += dec.decode(chunk, { stream: true });
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith('data:')) continue;
      let ev; try { ev = JSON.parse(line.slice(5)); } catch (e) { continue; }
      if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') res.write(ev.delta.text);
      else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
      else if (ev.type === 'error') console.error('API stream', JSON.stringify(ev).slice(0, 300));
    }
  }
  res.end(stop === 'max_tokens' ? '\n{"__truncated":true}\n' : '');
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/api/estado') return json(res, 200, { ok: authed(req), listo: !!(API_KEY && PASSWORD) });
    if (url.pathname === '/api/entrar' && req.method === 'POST') {
      if (!PASSWORD) return json(res, 500, { error: 'Falta configurar APP_PASSWORD en el servidor.' });
      if (limited('l|' + ip(req), 10, 600e3)) return json(res, 429, { error: 'Demasiados intentos: esperá 10 minutos.' });
      const b = await readBody(req), a = Buffer.from(String(b.clave || '')), p = Buffer.from(PASSWORD);
      if (a.length !== p.length || !crypto.timingSafeEqual(a, p)) return json(res, 401, { error: 'Contraseña incorrecta.' });
      const exp = Date.now() + 30 * 864e5;
      return json(res, 200, { ok: true }, { 'Set-Cookie': `rv=${sign(exp)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30 * 86400}${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}` });
    }
    if (url.pathname === '/api/resumir' && req.method === 'POST') {
      if (!authed(req)) return json(res, 401, { error: 'Hay que entrar con la contraseña.' });
      return await resumir(req, res);
    }
    if (req.method !== 'GET') return json(res, 405, { error: 'no' });
    const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    const file = path.normalize(path.join(PUB, rel));
    if (!file.startsWith(PUB + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end('No encontrado'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': rel.startsWith('vendor/') ? 'public, max-age=604800' : 'no-cache' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) json(res, e.code === 413 ? 413 : e.code === 400 ? 400 : 500, { error: e.code === 413 ? 'El material de esta parte es demasiado grande.' : 'Error del servidor.' }); else res.end();
  }
}).listen(PORT, () => console.log(`Riassunti Verónica en puerto ${PORT} · modelo ${MODEL}`));
