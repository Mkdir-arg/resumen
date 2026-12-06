# Arma public/index.html a partir de la página de la app (../app/page.src.html)
import re,shutil
s=open('../app/page.src.html').read()
shutil.copy('../app/engine.js','public/engine.js'); shutil.copy('../app/prompt.txt','prompt.txt')
for lib in ['jszip@3.10.1/dist/jszip.min.js','mammoth@1.8.0/mammoth.browser.min.js','pdfjs-dist@3.11.174/build/pdf.worker.min.js','pdfjs-dist@3.11.174/build/pdf.min.js']:
    a='https://cdn.jsdelivr.net/npm/'+lib; assert a in s; s=s.replace(a,'vendor/'+lib.split('/')[-1])
a="<script>\n/*__ENGINE__*/\n</script>"; assert a in s; s=s.replace(a,'<script src="engine.js"></script>')
a="const PROMPT = /*__PROMPT__*/;\n"; assert a in s; s=s.replace(a,'')
# pedido al servidor en lugar de Claude dentro de la app
a=s[s.index("      const head = i === 0"):s.index("      const base = blocks.slice();")]; s=s.replace(a,'')
a="const res = await sample([{ role: 'user', content: msg }], {\n        modelTier: 'complex', cache: false,"
assert a in s; s=s.replace(a,"const res = await sample({ material: parts[i], parte: i + 1, total: parts.length, titulo, extra, prof: $('prof').value }, {")
# capacidades -> servidor propio
i=s.index("// ---- capacidades"); j=s.index("}\n</script>",i)
s=s[:i]+'''// ---- servidor propio: Claude por /api/resumir, descarga directa
async function pedir(body, opts) {
  const r = await fetch('/api/resumir', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (r.status === 401) { pedirClave(); throw { message: 'Entrá con la contraseña y volvé a tocar Procesar.' }; }
  if (!r.ok) { let m = 'Error del servidor.'; try { m = (await r.json()).error || m; } catch (e) { } throw { message: m }; }
  const rd = r.body.getReader(), dec = new TextDecoder(); let text = '';
  for (;;) { const { done, value } = await rd.read(); if (done) break; text += dec.decode(value, { stream: true }); opts.onText && opts.onText({ text }); }
  const truncated = text.includes('{"__truncated":true}');
  return { text: text.replace('{"__truncated":true}', ''), truncated };
}
downloads = { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); } };
function pedirClave() { $('login').hidden = false; $('clave').focus(); }
$('loginf').onsubmit = async e => {
  e.preventDefault(); $('lmsg').textContent = '';
  try {
    const r = await fetch('/api/entrar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clave: $('clave').value }) });
    if (!r.ok) { $('lmsg').textContent = (await r.json()).error || 'No se pudo entrar.'; return; }
    $('login').hidden = true; $('clave').value = ''; sample = pedir; ready(); $('dl').disabled = !blocks.length;
  } catch (err) { $('lmsg').textContent = 'No se pudo conectar con el servidor.'; }
};
(async () => {
  try {
    const st = await (await fetch('/api/estado')).json();
    if (!st.listo) status('El servidor todavía no está configurado (falta la clave de API o la contraseña).', 'err');
    if (st.ok) { sample = pedir; ready(); $('dl').disabled = !blocks.length; } else pedirClave();
  } catch (e) { status('No se pudo conectar con el servidor.', 'err'); }
})();
'''+s[j:]
s=s.replace("$('dl').disabled = !downloads;","$('dl').disabled = false;").replace("$('dl').disabled = !(downloads && blocks.length);","$('dl').disabled = !blocks.length;")
s=s.replace("e && e.code === 'not_granted' ? 'Hace falta permitir que la app use Claude.' : ","")
s=s.replace('      <button class="btn alt" id="install" hidden>Instalar app</button>\n','')
s=s.replace("Prototipo v0.3: las imágenes","Versión 0.3: las imágenes")
login='''<style>
.login{position:fixed;inset:0;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(6px);display:grid;place-items:center;z-index:9;padding:16px}
.login[hidden]{display:none}
.login form{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:24px;display:grid;gap:14px;width:min(360px,100%)}
.login h2{margin:0;font:700 28px/1.1 Kalam,cursive;color:var(--pen)}
.login p{margin:0;font-size:14px;color:var(--err);min-height:20px}
</style>
<div class="login" id="login" hidden><form id="loginf">
  <h2>Riassunti · Verónica</h2>
  <label class="f">Contraseña<input type="password" id="clave" autocomplete="current-password" required></label>
  <button class="btn">Entrar</button><p id="lmsg" role="alert"></p>
</form></div>
'''
a='<header class="top">'; assert a in s; s=s.replace(a,login+a,1)
assert 'claude.use' not in s and 'PROMPT' not in s
open('public/index.html','w').write(s); print(len(s))
