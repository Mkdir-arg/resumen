const test = require('node:test'), assert = require('node:assert/strict'), http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const D = fs.mkdtempSync(path.join(os.tmpdir(), 'riassunti-')), pedidos = []; let falsa, srv, cookie, base;
const puerto = s => new Promise(r => s.listen(0, '127.0.0.1', () => r(s.address().port)));
const api = async (u, m = 'GET', b) => { const r = await fetch(base + u, { method: m, headers: { 'Content-Type': 'application/json', cookie: cookie || '' }, body: b && JSON.stringify(b) }); const t = await r.text(); let j = t; try { j = JSON.parse(t); } catch (e) { } return { code: r.status, j, r }; };
test.before(async () => {
  falsa = http.createServer((q, r) => { let b = ''; q.on('data', c => b += c); q.on('end', () => { pedidos.push(JSON.parse(b).messages[0].content); r.end('data: ' + JSON.stringify({ type: 'content_block_delta', delta: { type: 'text_delta', text: '{"diferencias":[]}' } }) + '\n\n'); }); });
  const pf = await puerto(falsa), tmp = http.createServer(), ps = await puerto(tmp); await new Promise(r => tmp.close(r)); base = 'http://127.0.0.1:' + ps;
  srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: ps, ANTHROPIC_API_KEY: 'x', APP_PASSWORD: 'p', DATA_DIR: D, ANTHROPIC_BASE_URL: 'http://127.0.0.1:' + pf }, stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(base); break; } catch (e) { await new Promise(r => setTimeout(r, 100)); } }
  const l = await api('/api/entrar', 'POST', { clave: 'p' }); cookie = (l.r.headers.get('set-cookie') || '').split(';')[0]; assert.ok(cookie, 'entra con la contraseña');
});
test.after(() => { srv.kill(); falsa.close(); fs.rmSync(D, { recursive: true, force: true }); });
const nuevo = async () => (await api('/api/resumenes', 'POST', { titulo: 'Tema', materia: 'clinica', blocks: [{ title: 'T' }], version: 'Generado por Claude' })).j.id;
const ANTES = ['(0) T', '(1) - il paziente', '(1) - fine', '(0) B'], DESP = ['(0) T', '(1) - il pz', '(1) - fine', '(0) B', '(0) C'];

test('guarda lo que se bajó, para comparar contra eso', async () => {
  const id = await nuevo(); await api('/api/resumenes/' + id, 'PUT', { blocks: [{ title: 'BAJADO' }], bajada: true }); await api('/api/resumenes/' + id, 'PUT', { blocks: [{ title: 'DESPUES' }] });
  const { j } = await api('/api/resumenes/' + id); assert.deepEqual(j.bajada, [{ title: 'BAJADO' }]); assert.deepEqual(j.blocks, [{ title: 'DESPUES' }]);
});
test('compara el Word corregido y le pasa a Claude los cambios numerados', async () => {
  const id = await nuevo(), { code, j } = await api(`/api/resumenes/${id}/externa`, 'POST', { op: 'comparar', nombre: 'corregido.docx', antes: ANTES, despues: DESP });
  assert.equal(code, 200); assert.equal(j.externa.cambios.length, 2); assert.equal(j.externa.nombre, 'corregido.docx');
  pedidos.length = 0; assert.equal((await api('/api/resumir', 'POST', { tipo: 'comparar', id })).code, 200);
  assert.match(pedidos[0], /CAMBIO 1[\s\S]*- \(1\) - il paziente[\s\S]*\+ \(1\) - il pz[\s\S]*CAMBIO 2/);
});
test('rechaza un Word que no es de ese resumen y avisa si no hay cambios', async () => {
  const id = await nuevo(); assert.equal((await api(`/api/resumenes/${id}/externa`, 'POST', { op: 'comparar', antes: ANTES, despues: ['otra', 'cosa', 'distinta', 'del todo'] })).code, 422);
  assert.equal((await api(`/api/resumenes/${id}/externa`, 'POST', { op: 'comparar', antes: ANTES, despues: ANTES })).j.externa.cambios.length, 0);
});
test('lo que ella confirma queda como regla, con sus palabras; lo que rechaza no vuelve', async () => {
  const id = await nuevo(), x = `/api/resumenes/${id}/externa`; await api(x, 'POST', { op: 'comparar', antes: ANTES, despues: DESP });
  const e = (await api(x, 'POST', { op: 'diferencias', diferencias: [{ que: 'Abreviaste paziente', regla: 'Escribir pz', cambios: [1] }, { que: 'Agregaste C', regla: '', cambios: [2] }, { que: 'inventada', regla: 'Inventada', cambios: [9] }, { que: 'otra', regla: 'Otra regla', cambios: [2] }] })).j.externa;
  assert.deepEqual(e.diferencias.map(d => [d.que, d.regla, d.cambios, d.estado]), [['Abreviaste paziente', 'Escribir pz', [1], ''], ['Agregaste C', '', [2], ''], ['otra', 'Otra regla', [2], '']]);
  assert.equal((await api('/api/reglas')).j.reglas.length, 0, 'nada es regla sin confirmar');
  assert.equal((await api(x, 'POST', { op: 'aceptar', n: 0, texto: 'Escribir siempre pz' })).j.externa.diferencias[0].estado, 'regla');
  assert.deepEqual((await api('/api/reglas')).j.reglas, ['Escribir siempre pz']);
  assert.equal((await api(x, 'POST', { op: 'descartar', n: 2 })).j.externa.diferencias[2].estado, 'no');
  pedidos.length = 0; await api('/api/resumir', 'POST', { tipo: 'comparar', id }); assert.match(pedidos[0], /RIFIUTATE[\s\S]*Otra regla/); assert.match(pedidos[0], /Escribir siempre pz/);
  assert.equal((await api('/api/resumenes/' + id)).j.externa.diferencias[0].estado, 'regla', 'se conserva al volver a abrir');
});
test('una edición hecha afuera también cuenta para las costumbres', async () => {
  const antes = (await api('/api/aprender')).j.corregidos, id = await nuevo(); await api(`/api/resumenes/${id}/externa`, 'POST', { op: 'comparar', antes: ANTES, despues: DESP });
  assert.equal((await api('/api/aprender')).j.corregidos, antes + 1);
});
