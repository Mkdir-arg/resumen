// Compara el Word que hizo la app con el que Verónica corrigió afuera: los dos se leen igual y se comparan renglón por renglón.
(function (root) {
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
  const txt = s => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);
  // árbol mínimo del XML de Word (sirve igual en el navegador y en las pruebas)
  function arbol(xml) {
    const raiz = { n: '', a: {}, h: [], t: '' }, pila = [raiz], re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<(\/?)([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g; let m;
    while ((m = re.exec(xml || ''))) {
      const top = pila[pila.length - 1];
      if (m[5] != null) { top.t += txt(m[5]); continue; } if (!m[2]) continue;
      if (m[1]) { if (pila.length > 1) pila.pop(); continue; }
      const a = {}; m[3].replace(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, (_, k, v, w) => { a[k.replace(/^w:/, '')] = txt(v ?? w); });
      const e = { n: m[2].replace(/^w:/, ''), a, h: [], t: '' }; top.h.push(e); if (!m[4]) pila.push(e);
    }
    return raiz;
  }
  const hijo = (e, n) => e && e.h.find(x => x.n === n), todos = (e, n, o = []) => { for (const x of e.h) { if (x.n === n) o.push(x); todos(x, n, o); } return o; };
  const val = (e, n) => { const x = hijo(e, n); return x ? x.a.val ?? '' : null; }, si = (e, n) => { const v = val(e, n); return v != null && !/^(0|false|none|off)$/.test(v); };
  const VINETA = { F0D8: '➢', F0B7: '•', F07E: '~', F077: '◆', F0A7: '▪' }, glifo = c => VINETA[c.toUpperCase()] || '•';
  const enUso = c => { const n = c.codePointAt(0); return n >= 0xF000 && n <= 0xF0FF ? glifo(n.toString(16)) : /^[-–—]$/.test(c) ? '-' : /^[~∼]$/.test(c) ? '~' : c === '' ? '•' : c; };

  function lineas({ doc, num, est }) {
    const N = arbol(num), abs = {}, listas = {};
    for (const a of todos(N, 'abstractNum')) abs[a.a.abstractNumId] = a;
    for (const x of todos(N, 'num')) listas[x.a.numId] = abs[val(x, 'abstractNumId')];
    const pd = hijo(todos(arbol(est), 'rPrDefault')[0], 'rPr'), base = +(pd && val(pd, 'sz')) || 0, out = [];
    const izq = i => i ? parseFloat(i.a.left ?? i.a.start ?? 'NaN') / 20 : NaN;
    function estilo(r) {
      if (!r) return ''; const f = []; if (si(r, 'b')) f.push('negrita'); if (si(r, 'u')) f.push('subrayado'); if (si(r, 'i')) f.push('cursiva'); if (si(r, 'strike')) f.push('tachado');
      const c = val(r, 'color'), z = +val(r, 'sz'), h = val(r, 'highlight'); if (c && !/^(auto|0{6})$/i.test(c)) f.push('color ' + c.toUpperCase()); if (h && h !== 'none') f.push('resaltado ' + h); if (z && z !== base) f.push('letra de ' + z / 2 + ' pt');
      return f.join(', ');
    }
    function parrafo(p, pre) {
      const pr = hijo(p, 'pPr'), np = hijo(pr, 'numPr'), id = np && val(np, 'numId'), lv = id && id !== '0' && listas[id] && listas[id].h.find(x => x.n === 'lvl' && (x.a.ilvl || '0') === (val(np, 'ilvl') || '0'));
      let marca = ''; if (lv) marca = val(lv, 'numFmt') === 'bullet' ? enUso(val(lv, 'lvlText') || '') : 'n.';
      let x = izq(hijo(pr, 'ind')); if (isNaN(x)) x = lv ? izq(hijo(hijo(lv, 'pPr'), 'ind')) : 0; if (isNaN(x)) x = 0;
      const tr = [], cajas = [], poner = (t, f) => { const u = tr[tr.length - 1]; if (u && (u.f === f || !t.trim())) u.t += t; else tr.push({ t, f }); };
      (function ver(e) {
        for (const c of e.h) {
          if (/^(pPr|del|moveFrom|instrText|mc:Fallback)$/.test(c.n)) continue;
          if (c.n === 'txbxContent') { cajas.push(c); continue; }
          if (c.n !== 'r') { ver(c); continue; }
          const f = estilo(hijo(c, 'rPr'));
          for (const k of c.h) { if (k.n === 't') poner(k.t, f); else if (k.n === 'tab' || k.n === 'br') poner(' ', f); else if (k.n === 'noBreakHyphen') poner('-', f); else if (k.n === 'sym') poner(glifo(k.a.char || '') + ' ', f); else if (k.n === 'drawing' || k.n === 'pict' || k.n === 'mc:AlternateContent') { if (todos(k, 'pic:pic').length || todos(k, 'v:imagedata').length) poner('[imagen]', f); ver(k); } }
        }
      })(p);
      const ini = (tr.map(r => r.t).join('').match(/^ */) || [''])[0].length; x += ini * 2.49;            // la hoja se arma con espacios: valen como sangría
      const s = tr.map(r => { const t = r.t.replace(/\s+/g, ' '); return r.f && t.trim() ? t.replace(/^( ?)(.*?)( ?)$/, `$1{${r.f}: $2}$3`) : t; }).join('').replace(/ +/g, ' ').trim();
      out.push(pre + (s ? `(${Math.max(0, Math.round(x / 18))}) ${marca ? marca + ' ' : ''}${s}` : '(renglón vacío)'));
      for (const c of cajas) cuerpo(c, pre + '[cuadro de texto] ');
    }
    function cuerpo(e, pre) {
      for (const c of e.h) {
        if (c.n === 'p') parrafo(c, pre);
        else if (c.n === 'tbl') { for (const f of c.h.filter(z => z.n === 'tr')) f.h.filter(z => z.n === 'tc').forEach((d, i) => cuerpo(d, pre + `[celda ${i + 1}] `)); }
        else if (/^(sdt|sdtContent|ins|customXml|body|document|)$/.test(c.n)) cuerpo(c, pre);
      }
    }
    cuerpo(arbol(doc), '');
    while (/\(renglón vacío\)$/.test(out[out.length - 1] || '')) out.pop();
    return out;
  }

  // tramos distintos entre dos listas de renglones: { previa, menos, mas }
  // con `separar`, los renglones seguidos que se corresponden uno a uno cuentan como cambios distintos
  function tramos(A, B, separar) {
    let i = 0; while (i < A.length && i < B.length && A[i] === B[i]) i++;
    let fa = A.length, fb = B.length; while (fa > i && fb > i && A[fa - 1] === B[fb - 1]) { fa--; fb--; }
    const x = A.slice(i, fa), y = B.slice(i, fb), n = x.length, m = y.length, out = []; if (!n && !m) return out;
    if (n * m > 4e6) return null;                                       // demasiado distinto: no es una corrección
    const T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let p = n - 1; p >= 0; p--) for (let q = m - 1; q >= 0; q--) T[p][q] = x[p] === y[q] ? T[p + 1][q + 1] + 1 : Math.max(T[p + 1][q], T[p][q + 1]);
    let p = 0, q = 0, menos = [], mas = [], previa = i ? A[i - 1] : '';
    const cerrar = () => { if (separar && menos.length > 1 && menos.length === mas.length && menos.every((l, k) => parecido([l], [mas[k]]) >= .5)) menos.forEach((l, k) => out.push({ previa: k ? menos[k - 1] : previa, menos: [l], mas: [mas[k]] })); else if (menos.length || mas.length) out.push({ previa, menos, mas }); menos = []; mas = []; };
    while (p < n || q < m) {
      if (p < n && q < m && x[p] === y[q]) { cerrar(); previa = x[p]; p++; q++; }
      else if (q >= m || (p < n && T[p + 1][q] >= T[p][q + 1])) menos.push(x[p++]); else mas.push(y[q++]);
    }
    cerrar(); return out;
  }
  // cuánto comparten, por palabras: sirve para avisar si subió el Word de otro resumen
  function parecido(A, B) {
    const pal = l => new Set(l.map(s => s.replace(/\{[^:{}]*: /g, '').replace(/\[[^\]]*\]|\(renglón vacío\)|\(\d+\)/g, '')).join(' ').toLowerCase().match(/[\p{L}\p{N}%]+/gu) || []);
    const a = pal(A), b = pal(B); if (!a.size || !b.size) return 0; let n = 0; for (const w of a) if (b.has(w)) n++; return n / Math.min(a.size, b.size);
  }
  const api = { lineas, tramos, parecido };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Comparar = api;
})(typeof window !== 'undefined' ? window : globalThis);
