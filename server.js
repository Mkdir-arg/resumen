// Riassunti · stile Verónica — servidor sin dependencias (Node 18+)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY || '';
const PASSWORD = process.env.APP_PASSWORD || '';
const MODEL = process.env.MODEL || 'claude-opus-5-5';
const API_URL = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com') + '/v1/messages';
const MAX_BODY = 3 * 1024 * 1024;       // el mapa recibe el material entero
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

const EXAMPLES = JSON.parse(fs.readFileSync(path.join(__dirname, 'examples.json'), 'utf8'));
const MATERIA = {
  clinica: 'Materia: psicologia clinica / psicosomatica (Calibri, niente corsivo). Molti casi clinici in riquadro (Dati: / Seq:).',
  farmaco: 'Materia: neurofarmacologia (niente corsivo). Ogni sostanza o classe di farmaci va in un riquadro grande a 1 colonna col nome in alto; dentro, sezioni con "mark":"tilde" (DEFINIZIONE: / CARATTERISTICHE: / NEUROBIOLOGIA: / MECCANISMO D’AZIONE: / TOLLERANZA-DIPENDENZA-ASTINENZA: / EFFETTI COLLATERALI: / TRATTAMENTI FARMACOLOGICI:), punti con "mark":"bullet", passi con 1° 2° 3°, confronti in riquadri a 2-3 colonne con "mark":"square".',
  sviluppo: 'Materia: psicologia dello sviluppo (usa *corsivo* per autori e termini tecnici; pezzi più corti; titolo centrato).',
};
const materia = b => (MATERIA[b.materia] ? b.materia : 'clinica');
function ejemplos(m) {
  return (EXAMPLES[m] || []).map((e, i) => `ESEMPIO REALE ${i + 1} (un pezzo del tuo riassunto "${e.file.replace(/\.docx$/, '').trim()}"):\n${e.lines.join('\n')}`).join('\n\n');
}
const clip = (v, n) => String(v || '').slice(0, n);
const reglasLista = b => (Array.isArray(b.reglas) ? b.reglas : []).filter(x => typeof x === 'string' && x.trim()).slice(0, 30).map(x => clip(x.replace(/\s+/g, ' ').trim(), 400));
const reglasTxt = b => { const r = reglasLista(b); return r.length ? `\n\nREGOLE PERSONALI DI VERÓNICA (le ha dettate lei: hanno la precedenza su tutto, anche sugli esempi; possono essere scritte in spagnolo):\n${r.map((t, i) => `${i + 1}. ${t}`).join('\n')}` : ''; };

function msgResumir(b) {
  const m = materia(b), parte = Math.max(1, b.parte | 0), total = Math.max(1, b.total | 0), titulo = clip(b.titulo, 200), extra = clip(b.extra, 1000);
  const secc = Array.isArray(b.secciones) && b.secciones.length ? ` Corrisponde alle sezioni ${b.secciones.join(', ')} della mappa.` : '';
  const head = parte === 1
    ? (titulo ? `Il titolo del riassunto è: ${titulo}` : 'Scegli tu il titolo dal materiale.')
    : `Questa è la parte ${parte} di ${total} dello stesso materiale: continua il riassunto SENZA riga "title".`;
  const mapa = b.mapa ? `\n\nMAPPA DI TUTTO IL MATERIALE (per orientarti: non ripetere ciò che appartiene ad altre parti, non saltare i concetti di questa parte):\n${clip(b.mapa, 12000)}` : '';
  return `${PROMPT}\n\n${ejemplos(m)}${reglasTxt(b)}\n\n${MATERIA[m]}\n${head}${secc}${extra ? `\nIndicazioni extra: ${extra}` : ''}${mapa}\n\nMATERIALE (righe che iniziano con "## " sono titoli del materiale, "- " sono elenchi):\n"""\n${String(b.material || '')}\n"""`;
}
function msgMapa(b) {
  return `Leggi tutto il MATERIALE di studio qui sotto e fanne la mappa per poi riassumerlo. Rispondi SOLO con un oggetto JSON, senza altro testo:
{"titolo":"TITOLO DEL TEMA IN MAIUSCOLO","sezioni":[{"n":1,"titolo":"nome della sezione","inizio":"le prime 8 parole ESATTE con cui comincia la sezione nel materiale","concetti":["ogni definizione, classificazione, meccanismo, autore, caso clinico o esempio importante, in 3-8 parole"],"riquadri":["solo se serve: confronti (A vs B) o casi clinici che meritano un riquadro"]}]}
Regole: segui l'ordine del materiale; da 3 a 15 sezioni; "inizio" deve essere copiato alla lettera dal materiale (serve per ritrovare il punto); non inventare concetti che non ci sono; ignora bibliografia, indice e intestazioni di pagina.

MATERIALE:
"""
${String(b.material || '')}
"""`;
}
function msgRevisar(b) {
  const m = materia(b);
  return `${PROMPT}${reglasTxt(b)}\n\n${MATERIA[m]}\n\nHai già scritto il RIASSUNTO di questa parte del materiale (righe numerate qui sotto). Adesso controllalo contro il MATERIALE${b.mapa ? ' e la MAPPA' : ''}: cerca solo concetti IMPORTANTI che mancano (definizioni, tipi di una classificazione, passaggi di un meccanismo, autori, casi clinici, effetti/sintomi elencati). Non correggere lo stile e non riscrivere ciò che c'è già.
Se non manca niente di importante, rispondi con una sola riga: {"ok":true}
Altrimenti rispondi SOLO con righe JSON, una per ogni aggiunta:
{"dopo":N,"blocks":[ ...righe nel tuo formato (item / tree / conn / box)... ]}
dove N è il numero della riga del riassunto DOPO la quale vanno inserite (0 = all'inizio). Scrivi le aggiunte nel tuo stile (scala, abbreviazioni, pezzi brevi). Massimo 8 aggiunte.
${b.mapa ? `\nMAPPA:\n${clip(b.mapa, 12000)}\n` : ''}
RIASSUNTO GIÀ SCRITTO:
${clip(b.lineas, 120000)}

MATERIALE:
"""
${String(b.material || '')}
"""`;
}
const selTxt = x => { const a = (Array.isArray(x) ? x : [x]).map(n => n | 0).filter(n => n > 0).slice(0, 60); return a.length ? `\nVerónica ha selezionato ${a.length > 1 ? 'i blocchi ' + a.join(', ') : 'il blocco ' + a[0]}: "questo", "questi", "qui", "la tabella", ecc. si riferiscono a ${a.length > 1 ? 'quei blocchi' : 'quel blocco'}.\n` : ''; };
function msgEditar(b) {
  const m = materia(b), hist = Array.isArray(b.historial) ? b.historial.slice(-8).map(h => `${h.de === 'v' ? 'Verónica' : 'Tu'}: ${clip(h.texto, 600)}`).join('\n') : '';
  return `${PROMPT}${reglasTxt(b)}\n\n${MATERIA[m]}\n\nAdesso NON devi riassumere: devi MODIFICARE un riassunto già fatto, come chiede Verónica (scrive in italiano o in spagnolo).
Il RIASSUNTO è qui sotto: una riga numerata per ogni blocco. Rispondi SOLO con righe JSON, una per operazione:
{"op":"replace","da":N,"a":M,"blocks":[...]}   sostituisce i blocchi da N a M (compresi) con quelli nuovi
{"op":"insert","dopo":N,"blocks":[...]}        inserisce dopo il blocco N (0 = all'inizio)
{"op":"delete","da":N,"a":M}                   cancella i blocchi da N a M
{"op":"move","da":N,"a":M,"dopo":K}            sposta i blocchi N..M dopo il blocco K
{"msg":"una frase breve, nella lingua di Verónica, che dice cosa hai fatto (o una domanda se la richiesta non è chiara)"}
Regole:
- I numeri sono sempre quelli della numerazione qui sotto, anche se fai più operazioni.
- Tocca solo ciò che serve: non riscrivere blocchi che non c'entrano. Per cambiare l'interno di un riquadro, sostituisci tutto il blocco del riquadro.
- "Un punto da cui escono N frecce" = un item con N complementi in "c" (l'app disegna le frecce). Cose che convergono = "j". Tabella con colonne e righe = "grid". Immagine del materiale = {"img":N} (lasciale dove sono, a meno che Verónica chieda di spostarle o toglierle; non inventare numeri). Riquadro con titolo = "box".
- Mantieni il tuo stile (scala, pezzi brevi, abbreviazioni ogni tanto). Non inventare contenuti: se servono informazioni nuove prendile dal MATERIALE; se non ci sono, lascia "…" e dillo in "msg".
- Ogni blocco può avere "dx": numero intero che lo sposta a destra (positivo) o a sinistra (negativo) a passi di circa 0,6 cm. Se Verónica chiede di spostare qualcosa a destra/sinistra, cambia "dx" e non toccare il resto. Anche un singolo nodo di un ALBERO può avere "dx" ({"t":"testo","dx":2}): sposta solo quel pezzo. Mantieni i "dx" che ci sono già.
- REGOLE: se Verónica detta una regola per i PROSSIMI riassunti ("da ora in poi", "sempre", "mai", "d'ora in avanti", "de ahora en más", "siempre", "nunca", "la próxima vez"), salvala con una riga {"regla":{"op":"add","texto":"la regola, breve e chiara, nella sua lingua"}}. Per cambiarne una già salvata: {"regla":{"op":"edit","n":N,"texto":"..."}}; per toglierla: {"regla":{"op":"del","n":N}} (N = numero nell'elenco REGOLE PERSONALI qui sopra). Se chiede quali regole ci sono, elencale in "msg". Se la regola vale anche per il riassunto aperto, applicala anche lì con le operazioni normali.
- Se non c'è nessun riassunto aperto, puoi solo gestire le regole o rispondere in "msg".
- Finisci sempre con una riga "msg".
${selTxt(b.seleccion)}${Array.isArray(b.fragmentos) && b.fragmentos.length ? `Dentro quel blocco ha selezionato solo ${b.fragmentos.length > 1 ? 'questi pezzi' : 'questo pezzo'}: ${b.fragmentos.slice(0, 12).map(t => JSON.stringify(clip(t, 120))).join(', ')}. "questo" si riferisce a ${b.fragmentos.length > 1 ? 'quei pezzi' : 'quel pezzo'}, non a tutto il blocco.\n` : ''}${hist ? `\nCONVERSAZIONE PRECEDENTE:\n${hist}\n` : ''}
RIASSUNTO:
${clip(b.lineas, 200000)}
${b.material ? `\nMATERIALE (solo come fonte per aggiunte):\n"""\n${clip(b.material, 60000)}\n"""\n` : ''}
RICHIESTA DI VERÓNICA: ${clip(b.pedido, 2000)}`;
}
const TIPOS = {
  editar: { msg: msgEditar, max: 16000, sinMaterial: true },
  resumir: { msg: msgResumir, max: 16000 },
  mapa: { msg: msgMapa, max: 6000 },
  revisar: { msg: msgRevisar, max: 8000 },
};

async function resumir(req, res) {
  if (!API_KEY) return json(res, 500, { error: 'Falta configurar ANTHROPIC_API_KEY en el servidor.' });
  if (limited('r|' + ip(req), 150, 3600e3)) return json(res, 429, { error: 'Demasiados pedidos: esperá un rato.' });
  const b = await readBody(req), tipo = TIPOS[b.tipo] || TIPOS.resumir;
  if (tipo.sinMaterial ? !String(b.pedido || '').trim() : String(b.material || '').trim().split(/\s+/).length < 30) return json(res, 400, { error: tipo.sinMaterial ? 'Pedido vacío.' : 'Material vacío.' });
  const ac = new AbortController(); res.on('close', () => ac.abort());
  const up = await fetch(API_URL, {
    method: 'POST', signal: ac.signal,
    headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: MODEL, max_tokens: tipo.max, stream: true, messages: [{ role: 'user', content: tipo.msg(b) }] }),
  });
  if (!up.ok) {
    const t = await up.text(); console.error('API', up.status, t.slice(0, 500));
    let detalle = ''; try { detalle = JSON.parse(t).error.message || ''; } catch (e) { }
    return json(res, 502, { error: (up.status === 401 ? 'La clave de API no es válida.' : up.status === 429 ? 'Claude está ocupado o se llegó al límite: probá en un minuto.' : `Error de la API (${up.status}).`) + (detalle ? ' ' + detalle.slice(0, 200) : '') });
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
    if (!res.headersSent) json(res, e.code === 413 ? 413 : e.code === 400 ? 400 : 500, { error: e.code === 413 ? 'El material es demasiado grande para procesarlo de una vez.' : 'Error del servidor.' }); else res.end();
  }
}).listen(PORT, () => console.log(`Riassunti Verónica en puerto ${PORT} · modelo ${MODEL}`));
