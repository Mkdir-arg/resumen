/* Motor de maquetado "stile Veronica" v0.2: bloques JSON -> líneas posicionadas -> .docx / vista previa */
(function (root) {
  const WID = {"c":{"r":{" ":226,"!":326,"\"":401,"#":498,"$":507,"%":715,"&":682,"'":221,"(":303,")":303,"*":498,"+":498,",":250,"-":306,".":252,"/":386,"0":507,"1":507,"2":507,"3":507,"4":507,"5":507,"6":507,"7":507,"8":507,"9":507,":":268,";":268,"<":498,"=":498,">":498,"?":463,"@":894,"A":579,"B":544,"C":533,"D":615,"E":488,"F":459,"G":631,"H":623,"I":252,"J":319,"K":520,"L":420,"M":855,"N":646,"O":662,"P":517,"Q":673,"R":543,"S":459,"T":487,"U":642,"V":567,"W":890,"X":519,"Y":487,"Z":468,"[":307,"\\":386,"]":307,"^":498,"_":498,"`":291,"a":479,"b":525,"c":423,"d":525,"e":498,"f":305,"g":471,"h":525,"i":229,"j":239,"k":455,"l":229,"m":799,"n":525,"o":527,"p":525,"q":525,"r":349,"s":391,"t":335,"u":525,"v":452,"w":715,"x":433,"y":453,"z":395,"{":314,"|":460,"}":314,"~":498,"à":479,"è":498,"é":498,"ì":229,"í":229,"ò":527,"ó":527,"ù":525,"ú":525,"À":579,"È":488,"É":488,"Ì":252,"Ò":662,"Ù":642,"ç":423,"Ç":533,"ñ":525,"’":250,"‘":250,"“":418,"”":418,"–":498,"—":905,"…":690,"°":339,"±":498,"·":252,"«":512,"»":512,"×":498,"÷":498,"µ":550,"²":336,"³":334,"½":671,"¼":636,"€":507,"§":498},"b":{" ":226,"!":326,"\"":438,"#":498,"$":507,"%":729,"&":705,"'":233,"(":312,")":312,"*":498,"+":498,",":258,"-":306,".":267,"/":430,"0":507,"1":507,"2":507,"3":507,"4":507,"5":507,"6":507,"7":507,"8":507,"9":507,":":276,";":276,"<":498,"=":498,">":498,"?":463,"@":898,"A":606,"B":561,"C":529,"D":630,"E":488,"F":459,"G":637,"H":631,"I":267,"J":331,"K":547,"L":423,"M":874,"N":659,"O":676,"P":532,"Q":686,"R":563,"S":473,"T":495,"U":653,"V":591,"W":906,"X":551,"Y":520,"Z":478,"[":325,"\\":430,"]":325,"^":498,"_":498,"`":300,"a":494,"b":537,"c":418,"d":537,"e":503,"f":316,"g":474,"h":537,"i":246,"j":255,"k":480,"l":246,"m":813,"n":537,"o":538,"p":537,"q":537,"r":355,"s":399,"t":347,"u":537,"v":473,"w":745,"x":459,"y":474,"z":397,"{":344,"|":475,"}":344,"~":498,"à":494,"è":503,"é":503,"ì":246,"í":246,"ò":538,"ó":538,"ù":537,"ú":537,"À":606,"È":488,"É":488,"Ì":267,"Ò":676,"Ù":653,"ç":418,"Ç":529,"ñ":537,"’":258,"‘":258,"“":435,"”":435,"–":498,"—":905,"…":711,"°":342,"±":498,"·":268,"«":539,"»":539,"×":498,"÷":498,"µ":563,"²":338,"³":336,"½":691,"¼":658,"€":507,"§":498},"i":{" ":226,"!":326,"\"":401,"#":498,"$":507,"%":715,"&":682,"'":221,"(":303,")":303,"*":498,"+":498,",":250,"-":306,".":252,"/":388,"0":507,"1":507,"2":507,"3":507,"4":507,"5":507,"6":507,"7":507,"8":507,"9":507,":":268,";":268,"<":498,"=":498,">":498,"?":463,"@":894,"A":579,"B":544,"C":522,"D":615,"E":488,"F":459,"G":631,"H":623,"I":252,"J":319,"K":520,"L":420,"M":855,"N":645,"O":654,"P":517,"Q":664,"R":543,"S":452,"T":487,"U":642,"V":567,"W":890,"X":519,"Y":487,"Z":468,"[":307,"\\":384,"]":307,"^":498,"_":498,"`":291,"a":514,"b":514,"c":416,"d":514,"e":478,"f":305,"g":514,"h":514,"i":229,"j":239,"k":455,"l":229,"m":791,"n":514,"o":513,"p":514,"q":514,"r":343,"s":389,"t":335,"u":514,"v":446,"w":715,"x":433,"y":447,"z":395,"{":314,"|":460,"}":314,"~":498,"à":514,"è":478,"é":478,"ì":229,"í":229,"ò":513,"ó":513,"ù":514,"ú":514,"À":579,"È":488,"É":488,"Ì":252,"Ò":654,"Ù":642,"ç":416,"Ç":522,"ñ":514,"’":250,"‘":250,"“":418,"”":418,"–":498,"—":905,"…":690,"°":339,"±":498,"·":252,"«":512,"»":512,"×":498,"÷":498,"µ":538,"²":336,"³":334,"½":671,"¼":636,"€":507,"§":498}},"t":{"r":{" ":250,"!":333,"\"":408,"#":500,"$":500,"%":833,"&":778,"'":180,"(":333,")":333,"*":500,"+":564,",":250,"-":333,".":250,"/":278,"0":500,"1":500,"2":500,"3":500,"4":500,"5":500,"6":500,"7":500,"8":500,"9":500,":":278,";":278,"<":564,"=":564,">":564,"?":444,"@":921,"A":722,"B":667,"C":667,"D":722,"E":611,"F":556,"G":722,"H":722,"I":333,"J":389,"K":722,"L":611,"M":889,"N":722,"O":722,"P":556,"Q":722,"R":667,"S":556,"T":611,"U":722,"V":722,"W":944,"X":722,"Y":722,"Z":611,"[":333,"\\":278,"]":333,"^":469,"_":500,"`":333,"a":444,"b":500,"c":444,"d":500,"e":444,"f":333,"g":500,"h":500,"i":278,"j":278,"k":500,"l":278,"m":778,"n":500,"o":500,"p":500,"q":500,"r":333,"s":389,"t":278,"u":500,"v":500,"w":722,"x":500,"y":500,"z":444,"{":480,"|":200,"}":480,"~":541,"à":444,"è":444,"é":444,"ì":278,"í":278,"ò":500,"ó":500,"ù":500,"ú":500,"À":722,"È":611,"É":611,"Ì":333,"Ò":722,"Ù":722,"ç":444,"Ç":667,"ñ":500,"’":333,"‘":333,"“":444,"”":444,"–":500,"—":1000,"…":1000,"°":400,"±":549,"·":333,"«":500,"»":500,"×":564,"÷":549,"µ":576,"²":300,"³":300,"½":750,"¼":750,"€":500,"§":500},"b":{" ":250,"!":333,"\"":555,"#":500,"$":500,"%":1000,"&":833,"'":278,"(":333,")":333,"*":500,"+":570,",":250,"-":333,".":250,"/":278,"0":500,"1":500,"2":500,"3":500,"4":500,"5":500,"6":500,"7":500,"8":500,"9":500,":":333,";":333,"<":570,"=":570,">":570,"?":500,"@":930,"A":722,"B":667,"C":722,"D":722,"E":667,"F":611,"G":778,"H":778,"I":389,"J":500,"K":778,"L":667,"M":944,"N":722,"O":778,"P":611,"Q":778,"R":722,"S":556,"T":667,"U":722,"V":722,"W":1000,"X":722,"Y":722,"Z":667,"[":333,"\\":278,"]":333,"^":581,"_":500,"`":333,"a":500,"b":556,"c":444,"d":556,"e":444,"f":333,"g":500,"h":556,"i":278,"j":333,"k":556,"l":278,"m":833,"n":556,"o":500,"p":556,"q":556,"r":444,"s":389,"t":333,"u":556,"v":500,"w":722,"x":500,"y":500,"z":444,"{":394,"|":220,"}":394,"~":520,"à":500,"è":444,"é":444,"ì":278,"í":278,"ò":500,"ó":500,"ù":556,"ú":556,"À":722,"È":667,"É":667,"Ì":389,"Ò":778,"Ù":722,"ç":444,"Ç":722,"ñ":556,"’":333,"‘":333,"“":500,"”":500,"–":500,"—":1000,"…":1000,"°":400,"±":549,"·":333,"«":500,"»":500,"×":570,"÷":549,"µ":576,"²":300,"³":300,"½":750,"¼":750,"€":500,"§":500},"i":{" ":250,"!":333,"\"":420,"#":500,"$":500,"%":833,"&":778,"'":214,"(":333,")":333,"*":500,"+":675,",":250,"-":333,".":250,"/":278,"0":500,"1":500,"2":500,"3":500,"4":500,"5":500,"6":500,"7":500,"8":500,"9":500,":":333,";":333,"<":675,"=":675,">":675,"?":500,"@":920,"A":611,"B":611,"C":667,"D":722,"E":611,"F":611,"G":722,"H":722,"I":333,"J":444,"K":667,"L":556,"M":833,"N":667,"O":722,"P":611,"Q":722,"R":611,"S":500,"T":556,"U":722,"V":611,"W":833,"X":611,"Y":556,"Z":556,"[":389,"\\":278,"]":389,"^":422,"_":500,"`":333,"a":500,"b":500,"c":444,"d":500,"e":444,"f":278,"g":500,"h":500,"i":278,"j":278,"k":444,"l":278,"m":722,"n":500,"o":500,"p":500,"q":500,"r":389,"s":389,"t":278,"u":500,"v":444,"w":667,"x":444,"y":444,"z":389,"{":400,"|":275,"}":400,"~":541,"à":500,"è":444,"é":444,"ì":278,"í":278,"ò":500,"ó":500,"ù":500,"ú":500,"À":611,"È":611,"É":611,"Ì":333,"Ò":722,"Ù":722,"ç":444,"Ç":667,"ñ":500,"’":333,"‘":333,"“":556,"”":556,"–":500,"—":889,"…":889,"°":400,"±":549,"·":250,"«":500,"»":500,"×":675,"÷":549,"µ":576,"²":300,"³":300,"½":750,"¼":750,"€":500,"§":500}}};
  // perfiles medidos en sus Word: clínica/farmaco = Calibri 11; sviluppo = Times New Roman 12 con medianil
  const PROFILES = {
    calibri: { w: WID.c, pt: 11, font: 'Calibri', css: 'Carlito, Calibri, sans-serif', gutter: 0, lh: 14.49, titleCenter: false },
    times: { w: WID.t, pt: 12, font: 'Times New Roman', css: 'Tinos, "Times New Roman", serif', gutter: 284, lh: 14.89, titleCenter: true },
  };
  let P = PROFILES.calibri;
  const ARROW = '→';
  const STEP = 18;
  const contentW = () => (16838 - 1440 - P.gutter) / 20;

  function cw(ch, b, i) {
    if (ch === ARROW) return 0.89 * P.pt;
    const t = b ? P.w.b : i ? P.w.i : P.w.r;
    const v = t[ch];
    return (v != null ? v : t['n']) * P.pt / 1000;
  }
  const SPACE = () => cw(' ');
  const GAP = () => 4 * SPACE();          // hueco típico entre fragmentos en la misma línea: 4 espacios
  const DOWN = () => 2.5 * SPACE();       // escalera: el pedazo siguiente arranca ~6 pt después del final del de arriba

  function parseInline(s) {
    const out = []; let b = false, u = false, i = false, buf = '';
    s = String(s || '').replace(/-->|->|⇒|➔|➜|➞/g, ARROW);
    const flush = () => { if (buf) out.push({ t: buf, b, u, i }); buf = ''; };
    for (let k = 0; k < s.length; k++) {
      if (s.startsWith('**', k)) { flush(); b = !b; k++; continue; }
      if (s.startsWith('__', k)) { flush(); u = !u; k++; continue; }
      if (s[k] === '*' && (i || (s[k + 1] && s[k + 1] !== ' ' && s.indexOf('*', k + 1) > k))) { flush(); i = !i; continue; }
      buf += s[k];
    }
    flush();
    return out;
  }
  function width(runs) { let w = 0; for (const r of runs) for (const ch of r.t) w += cw(ch, r.b, r.i); return w; }
  function styled(runs, b, u) { return runs.map(r => ({ ...r, b: r.b || b, u: r.u || u })); }

  function wrapRuns(runs, maxW) {
    const toks = [];
    for (const r of runs) for (const m of r.t.match(/\S+\s*|\s+/g) || []) toks.push({ ...r, t: m });
    const lines = []; let cur = [], w = 0;
    for (const tk of toks) {
      const tw = width([{ ...tk, t: tk.t.trimEnd() }]);
      if (cur.length && w + tw > maxW) { lines.push(cur); cur = []; w = 0; }
      cur.push(tk); w += width([tk]);
    }
    if (cur.length) lines.push(cur);
    if (!lines.length) lines.push([]);
    return lines.map(l => {
      const m = []; for (const tk of l) { const p = m[m.length - 1]; if (p && p.b === tk.b && p.u === tk.u && p.i === tk.i) p.t += tk.t; else m.push({ ...tk }); }
      if (m.length) m[m.length - 1].t = m[m.length - 1].t.trimEnd();
      return m;
    });
  }

  function node(n) {
    if (typeof n === 'string') return { t: n, c: [], d: [] };
    if (Array.isArray(n)) return { t: '', c: n, d: [] };
    return { t: n.t || n.text || '', c: n.c || n.children || [], d: n.d || n.down || [], j: n.j || null, src: n.__ref ? null : n, ref: n.__ref || null };
  }

  // c = hijos a la derecha (el primero en la misma línea, el resto apilados debajo del primero)
  // d = continuación en escalera: debajo, arrancando donde termina el texto de arriba
  // marcas a mano (medidas en sus hojas impresas): y en "renglones" (0 = arriba del renglón r0)
  const MID = 0.55;
  // par: de dónde cuelga el nodo (para poder editarlo desde la hoja)
  function place(raw, x, r, rows, maxX, marks, par) {
    marks = marks || [];
    const n = node(raw);
    const ref = n.ref || (n.src ? Object.assign({ o: n.src, k: 't' }, par || {}) : null);
    const runs = parseInline(n.t.trim());
    if (!runs.length) {
      const kids = n.c.concat(n.d);
      let nr = r; kids.forEach((ch, i) => { nr = place(ch, x, i === 0 ? r : nr, rows, maxX, marks, par); });
      return kids.length ? nr : r + 1;
    }
    const minW = Math.min(140, maxX * 0.45);
    if (maxX - x < minW) x = Math.max(0, maxX - minW);
    // dx del nodo: corre solo este pedazo; lo que cuelga de él no se mueve
    const sx = Math.max(-x, Math.min(Math.max(0, maxX - 40 - x), (n.src && Number(n.src.dx) || 0) * STEP)), xs = x + sx;
    const parts = wrapRuns(runs, maxX - xs);
    parts.forEach((p, i) => { (rows[r + i] = rows[r + i] || []).push({ x: xs, runs: p, ref }); });
    const lastR = r + parts.length - 1;
    const endX = x + width(parts[parts.length - 1]);
    let nr = lastR + 1;
    if (n.c.length) {
      let cx = endX + GAP(), cr = lastR;
      const need = Math.max(...n.c.map(ch => width(parseInline(node(ch).t.trim()))));
      const room = maxX - cx - (n.j ? width(parseInline(String(n.j))) + 20 : 0);
      if (room < Math.min(220, maxX * 0.3) || room < minW || (cx + need > maxX && room < 0.55 * need)) { cx = Math.max(0, Math.min(x + STEP * 2, maxX - minW)); cr = lastR + 1; }
      nr = cr;
      const starts = [];
      n.c.forEach((ch, i) => { const r0 = i === 0 ? cr : nr; starts.push(r0); nr = place(ch, cx, r0, rows, maxX, marks, { list: n.src && n.src.c, kind: 'c' }); });
      const k = starts.length, rA = starts[0], rZ = starts[k - 1];
      if (cr === lastR && k >= 2) {
        // horquilla ⌐ (2-3 hijos) o abanico de curvas (4+)
        const px = endX + sx + 2, vx = cx - 4, y0 = lastR + MID;
        let path;
        if (k < 4) path = [['M', px, y0], ['L', vx, y0], ['L', vx, rZ + MID + 0.1]];
        else {
          // abanico: todas las curvas salen del mismo punto y entran por la izquierda de cada hijo
          path = [['M', px, y0], ['L', cx - 2, y0]];
          starts.slice(1).forEach(ri => path.push(['M', px, y0], ['C', px - 7, y0 + (ri - y0) * 0.55, cx - 12, ri + MID, cx - 2, ri + MID]));
        }
        marks.push({ r0: lastR, path });
      } else if (cr > lastR && k >= 3) {
        // peine ⊢ a la izquierda de la lista
        const vx = cx - 5, path = [['M', vx, rA + 0.2], ['L', vx, rZ + 0.85]];
        starts.forEach(ri => path.push(['M', vx, ri + MID], ['L', cx - 2, ri + MID]));
        marks.push({ r0: rA, path });
      } else if (cr > lastR && k === 2) {
        marks.push({ r0: rA, path: [['M', cx - 2, rA + MID], ['L', cx - 9, (rA + rZ) / 2 + MID], ['L', cx - 2, rZ + MID]] });
      }
      if (n.j) {
        // convergencia: los hijos apilados siguen con una misma frase → llave }
        let maxEnd = 0;
        for (let q = rA; q <= rZ; q++) for (const sg of rows[q] || []) if (sg.x >= cx - 1) maxEnd = Math.max(maxEnd, sg.x + width(sg.runs));
        const jx = Math.min(maxEnd + 14, maxX - 120);
        place({ t: String(typeof n.j === 'object' ? n.j.t || '' : n.j), __ref: n.src ? { o: n.src, k: 'j', kind: 'j' } : null }, jx, rZ, rows, maxX, marks);
        const a = maxEnd + 1.5, w = 6, m = a + w / 2, top = rA + 0.12, bot = rZ + 0.95, mid = (top + bot) / 2;
        marks.push({ r0: rA, path: [['M', a, top], ['C', m, top, m, top, m, top + 0.25], ['L', m, mid - 0.2], ['C', m, mid, m, mid, a + w, mid],
          ['M', a + w, mid], ['C', m, mid, m, mid, m, mid + 0.2], ['L', m, bot - 0.25], ['C', m, bot, m, bot, a, bot]] });
        nr = Math.max(nr, rZ + 1);
      }
    }
    if (n.d.length) {
      let dx = endX + DOWN();
      const need = Math.max(...n.d.map(ch => width(parseInline(node(ch).t.trim()))));
      if (dx + Math.min(need, 260) > maxX) dx = Math.max(0, maxX - Math.min(need, 260));
      n.d.forEach(ch => { nr = place(ch, dx, nr, rows, maxX, marks, { list: n.src && n.src.d, kind: 'd' }); });
    }
    return nr;
  }

  const refd = (runs, ref) => runs.map(r => Object.assign({}, r, { ref }));
  // títulos al costado ("lato"): los títulos van en una columna a la izquierda, a la altura de su contenido
  // títulos al margen ("margine"): arriba de su contenido, pero más a la izquierda que los guiones
  const esDef = t => /^\W*def(inizion[ei])?\b/i.test(String(t).replace(/\*|_/g, ''));
  const esTit = b => b && typeof b === 'object' && (b.title != null || b.section != null || b.heading != null);
  const hayLato = bs => (blocksDe(bs)).some(b => esTit(b) && b.lato === true);
  const blocksDe = bs => (Array.isArray(bs) ? bs : []).flatMap(b => !b || typeof b !== 'object' ? [] : [b].concat(Array.isArray(b.box) ? b.box.flatMap(c => blocksDe(c && c.blocks)) : [], Array.isArray(b.grid) ? b.grid.flat().flatMap(c => blocksDe(c && c.blocks)) : []));
  function ladoRuns(b, blocks) {
    const k = b.title != null ? 'title' : b.section != null ? 'section' : 'heading';
    return refd(styled(parseInline(b[k]), k !== 'heading' || b.b !== false, k !== 'heading' || b.u !== false), { o: b, k, b, blist: blocks });
  }
  function correrLineas(lines, C) {
    for (const l of lines) { if (l.type === 'tbl') l.ind += C; else l.left += C; for (const m of l.marks || []) m.path = m.path.map(c => c.map((v, i) => i % 2 ? v + C : v)); }
  }
  function juntarLados(lines, lados, C) {
    const vacia = l => l.type === 'p' && !l.runs.length, out = lines.slice(0, lados.length ? lados[0].at : lines.length);
    lados.forEach((ld, q) => {
      let grupo = lines.slice(ld.at, q + 1 < lados.length ? lados[q + 1].at : lines.length);
      if (grupo.some(l => !vacia(l))) while (vacia(grupo[0])) grupo.shift();        // el contenido arranca a la altura del título
      const filas = wrapRuns(ld.runs, C - ld.x - 8).map((r, i) => ({ x: ld.x, runs: r, mark: i === 0 ? ld.mark : null, bi: ld.bi }));
      let i = 0;
      for (const l of grupo) {
        if (l.type !== 'p') while (i < filas.length) out.push({ type: 'p', left: C, runs: [], side: filas[i], bi: filas[i++].bi });
        if (i < filas.length) l.side = filas[i++];
        out.push(l);
      }
      while (i < filas.length) out.push({ type: 'p', left: C, runs: [], side: filas[i], bi: filas[i++].bi });
    });
    return out;
  }

  function layout(blocks, W, scale, reg, top, lato) {
    lato = lato || (top !== undefined && hayLato(blocks));
    const alLado = b => LADO > 0 && esTit(b) && b.lato !== false, lados = [];
    // ancho de la columna de títulos: lo que piden los títulos, con un tope
    let LADO = 0;
    if (lato && W >= 330) { LADO = 1; const an = (blocks || []).filter(alLado).map(b => width(ladoRuns(b, blocks)) + 30); LADO = an.length ? Math.max(70, Math.min(Math.max(...an), W * 0.26, 210)) : 0; W -= LADO; }
    const ctx = { itemX: 36 * scale, lines: [], lastLine: null, pendingConn: null };
    const lv = v => v * scale;
    const MARK = {
      section: { abs: 'section', text: lv(36) }, dash: { abs: 'dash', text: lv(36) },
      tilde: { abs: 'tilde', text: lv(36) }, diamond: { abs: 'diamond', text: lv(36) },
      bullet: { abs: 'bullet', text: lv(72) }, square: { abs: 'square', text: lv(72) },
      num: { abs: 'num', text: lv(72) },
    };
    let numId = null;
    const firstW = raw => width(parseInline(node(raw).t.trim()));
    // si viene después de un conector, el texto se centra debajo de él (medido: centro ~32 pt a la izquierda)
    const afterConn = (x, raw, explicit) => {
      const c = ctx.pendingConn; ctx.pendingConn = null;
      if (!c || explicit) return x;
      const w = Math.min(firstW(raw), W - x);
      return Math.max(x, Math.min(W - w, c - 40 - w / 2));
    };
    const pushRows = (rows, left, mark, marks) => {
      const base = ctx.lines.length;
      let prevExt = null;
      rows.forEach((segs, i) => {
        segs = (segs || []).sort((a, b) => a.x - b.x);
        const L = Math.min(left, segs.length ? segs[0].x : left);
        const line = { type: 'p', left: L, mark: i === 0 ? mark : null, runs: toRuns(segs, L) };
        ctx.lines.push(line);
        if (segs.length) {
          const ext = [segs[0].x, segs[segs.length - 1].x + width(segs[segs.length - 1].runs)];
          // renglón cortado o apilado: el conector se centra sobre los dos últimos renglones
          ctx.lastLine = prevExt && Math.abs(prevExt[0] - ext[0]) < 2 ? [ext[0], Math.max(ext[1], prevExt[1])] : ext;
          prevExt = ext;
        }
      });
      for (const m of marks || []) {
        const line = ctx.lines[base + m.r0]; if (!line) continue;
        (line.marks = line.marks || []).push({ arrow: m.arrow, path: m.path.map(c => c.map((v, i) => i === 0 || i % 2 ? v : v - m.r0)) });
      }
    };
    let n0 = 0, prevBi = -1;
    const tag = bi => { if (top) for (let k = n0; k < ctx.lines.length; k++) ctx.lines[k].bi = prevBi; n0 = ctx.lines.length; prevBi = bi; };
    let bi = -1;
    for (const b of blocks || []) {
      tag(++bi);
      const dx = (Number(b.dx) || 0) * STEP, sh = v => Math.max(0, Math.min(W - 60, v + dx));
      if (!b || typeof b !== 'object') continue;
      if (alLado(b)) {
        numId = null; ctx.pendingConn = null; ctx.itemX = MARK.section.text;
        const mk = b.section != null ? { abs: b.mark === 'dash' ? 'dash' : b.mark === 'tilde' ? 'tilde' : 'section' } : null;
        lados.push({ at: ctx.lines.length, runs: ladoRuns(b, blocks), mark: mk, x: b.title != null ? 0 : 18, bi: top ? bi : -1 });
      } else if (b.title != null) {
        numId = null; ctx.pendingConn = null;
        const center = b.center != null ? b.center : P.titleCenter;
        ctx.lines.push({ type: 'p', left: 0, align: center ? 'center' : null, runs: refd(styled(parseInline(b.title), true, true), { o: b, k: 'title', b, blist: blocks }) });
        ctx.lines.push({ type: 'p', left: 0, runs: [] });
      } else if (b.section != null) {
        numId = null; ctx.itemX = MARK.section.text; ctx.pendingConn = null;
        const sx = b.margine ? sh(18) : sh(ctx.itemX); ctx.titX = b.margine && esDef(b.section) ? sx : null;
        ctx.lines.push({ type: 'p', left: sx, mark: { abs: b.mark === 'dash' ? 'dash' : b.mark === 'tilde' ? 'tilde' : 'section' }, runs: refd(styled(parseInline(b.section), true, true), { o: b, k: 'section', b, blist: blocks }) });
      } else if (b.heading != null) {
        const x = ctx.itemX + lv(18) * (b.indent != null ? b.indent : 1);
        const hx = b.margine ? sh(0) : sh(x); ctx.titX = b.margine && esDef(b.heading) ? hx : null;
        ctx.lines.push({ type: 'p', left: hx, runs: refd(styled(parseInline(b.heading), b.b !== false, b.u !== false), { o: b, k: 'heading', b, blist: blocks }) });
      } else if (b.item != null) {
        const mk = MARK[b.mark] || MARK.dash;
        const mark = { abs: mk.abs };
        if (mk.abs === 'num') { if (numId == null) numId = reg.newNum(); mark.numId = numId; }
        ctx.itemX = mk.text; ctx.pendingConn = null;
        const rows = [], marks = []; place(b.item, sh(mk.text), 0, rows, W, marks, { b, blist: blocks, kind: 'root' });
        pushRows(rows, sh(mk.text), mark, marks);
      } else if (b.tree != null || b.text != null) {
        const raw = b.tree != null ? b.tree : b.text;
        let x = ctx.itemX + lv(18) + STEP * (b.indent || 0);
        x = afterConn(Math.min(x, W - 160), raw, b.indent != null);
        if (ctx.titX != null) x = ctx.titX;                           // la definición va alineada con su "DEF"
        ctx.titX = null;
        const rows = [], marks = []; place(raw, sh(x), 0, rows, W, marks, { b, blist: blocks, kind: 'root' });
        pushRows(rows, Math.min(sh(x), ctx.itemX), null, marks);
      } else if (b.conn != null) {
        const runs = parseInline(b.conn); const w = width(runs);
        // medido en 559 conectores: van en una columna casi fija, apenas a la derecha del centro de la hoja (x≈414 de 770)
        const cx = Math.max(w / 2, Math.min(W - w / 2, Math.max(ctx.itemX + w / 2, W * 0.538) + dx));
        const ax = cx - w / 2 - 5;
        pushRows([[{ x: cx - w / 2, runs, ref: { o: b, k: 'conn', b, blist: blocks } }]], ctx.itemX, null, b.arrow === false ? [] : [{ r0: 0, arrow: true, path: [['M', ax, -0.3], ['L', ax, 0.85]] }]);
        ctx.pendingConn = cx;
      } else if (b.img != null) {
        // imagen del material: debajo del texto, con tamaño que entre en la hoja
        ctx.pendingConn = null;
        const im = IMAGES[b.img], left = sh(Math.min(ctx.itemX + lv(18), W * 0.4));
        const maxW = Math.min(W - left, Number(b.w) || 340 * Math.max(scale, 0.6)), maxH = Number(b.w) ? 420 : 250;
        const nw = im ? im.w * 0.75 : 160, nh = im ? im.h * 0.75 : 40, k = Math.min(1, maxW / nw, maxH / nh);
        ctx.lines.push({ type: 'img', id: b.img, left, w: nw * k, h: nh * k, missing: !im });
      } else if (b.gap != null) {
        for (let i = 0; i < (b.gap || 1); i++) ctx.lines.push({ type: 'p', left: ctx.itemX, runs: [] });
      } else if (Array.isArray(b.grid)) {
        ctx.pendingConn = null; numId = null;
        const last = ctx.lines[ctx.lines.length - 1];
        if (last && last.type === 'p' && last.runs.length) ctx.lines.push({ type: 'p', left: ctx.itemX, runs: [] });
        const rowsIn = b.grid.filter(Array.isArray), n = Math.max(1, ...rowsIn.map(r => r.length));
        const ind = Math.max(0, Math.min(W * 0.6, (b.full ? 0 : Math.min(ctx.itemX, lv(36))) + dx)), colW = (W - ind) / n, inner = colW - 18;
        const cellLines = (c, head) => {
          if (c && typeof c === 'object') return layout(c.blocks || [], inner, Math.min(scale, n > 1 ? 0.5 : 0.75), reg, undefined, lato);
          const t = String(c == null ? '' : c).trim(); if (!t) return [];
          return wrapRuns(styled(parseInline(t), !!head, false), inner).map(r => ({ type: 'p', left: 0, align: head ? 'center' : null, runs: r }));
        };
        const cref = (r, ci) => (r[ci] && typeof r[ci] === 'object' ? null : { o: r, k: ci, kind: 'cell', b, blist: blocks });
        const crefs = rowsIn.map(r => Array.from({ length: n }, (_, ci) => cref(r, ci)));
        const rows = rowsIn.map((r, ri) => Array.from({ length: n }, (_, ci) => { const ls = cellLines(r[ci], ri === 0 && b.header !== false), rf = crefs[ri][ci]; if (rf) ls.forEach(l => { l.runs = refd(l.runs, rf); }); return ls; }));
        ctx.lines.push({ type: 'tbl', ind, colW, n, header: null, rows, cellRefs: crefs });
        ctx.lines.push({ type: 'p', left: ctx.itemX, runs: [] });
      } else if (b.box != null) {
        ctx.pendingConn = null;
        const last = ctx.lines[ctx.lines.length - 1];
        if (last && last.type === 'p' && last.runs.length) ctx.lines.push({ type: 'p', left: ctx.itemX, runs: [] });
        const cols = Array.isArray(b.box) ? b.box : [b.box];
        const ind = Math.max(0, Math.min(W * 0.6, (b.full ? 0 : Math.min(ctx.itemX, lv(36))) + dx));
        const colW = (W - ind) / cols.length, inner = colW - 18;
        const cells = cols.map(c => layout(c.blocks || [], inner, Math.min(scale, cols.length > 1 ? 0.5 : 0.75), reg, undefined, lato));
        ctx.lines.push({ type: 'tbl', ind, colW, n: cols.length, header: cols.some(c => c.title) ? cols.map(c => c.title || '') : null, headRefs: cols.map(c => ({ o: c, k: 'title', kind: 'boxtitle', b, blist: blocks })), rows: [cells] });
        ctx.lines.push({ type: 'p', left: ctx.itemX, runs: [] });
        numId = null;
      }
    }
    tag(-1);
    if (LADO) { correrLineas(ctx.lines, LADO); return juntarLados(ctx.lines, lados, LADO); }
    return ctx.lines;
  }

  // posiciones -> espacios, como lo hace Verónica
  function toRuns(segs, left) {
    const out = []; let cur = left; const sp = SPACE();
    for (const s of segs) {
      if (s.x > cur + 0.5 || out.length) {
        let n = Math.round((s.x - cur) / sp);
        n = out.length ? Math.max(1, n) : Math.max(0, n);
        if (n) { out.push({ t: ' '.repeat(n) }); cur += n * sp; }
      }
      for (const r of s.runs) out.push(s.ref ? Object.assign({}, r, { ref: s.ref }) : r);
      cur += width(s.runs);
    }
    return out;
  }

  function registry() { let next = 10; const nums = []; return { nums, newNum() { const id = next++; nums.push(id); return id; } }; }

  // ---- DOCX
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ABS = { section: 1, dash: 2, bullet: 3, tilde: 5, diamond: 6, square: 7 };
  function runXml(r, sz) {
    const pr = (r.b ? '<w:b/><w:bCs/>' : '') + (r.i ? '<w:i/><w:iCs/>' : '') + (r.u ? '<w:u w:val="single"/>' : '') + (sz ? `<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>` : '');
    const rp = pr ? `<w:rPr>${pr}</w:rPr>` : '';
    return r.t.split(ARROW).map((part, i) => (i ? `<w:r>${rp}<w:sym w:font="Wingdings" w:char="F0E0"/></w:r>` : '') +
      (part ? `<w:r>${rp}<w:t xml:space="preserve">${esc(part)}</w:t></w:r>` : '')).join('');
  }
  // ---- marcas como formas de Word ancladas al párrafo
  let shapeId = 1;
  const INK = '3A3A3A';
  function markPts(m) {
    const pts = [];
    for (const c of m.path) for (let i = 1; i < c.length; i += 2) pts.push([c[i], c[i + 1] * P.lh]);
    return pts;
  }
  function markXml(m) {
    const pts = markPts(m), E = 12700;
    const x0 = Math.min(...pts.map(p => p[0])) - 1, y0 = Math.min(...pts.map(p => p[1])) - 1;
    const w = Math.max(2, Math.max(...pts.map(p => p[0])) - x0 + 1), h = Math.max(2, Math.max(...pts.map(p => p[1])) - y0 + 1);
    const e = v => Math.round(v * E);
    const pt = (x, y) => `<a:pt x="${e(x - x0)}" y="${e(y * P.lh - y0)}"/>`;
    const cmds = m.path.map(c => c[0] === 'M' ? `<a:moveTo>${pt(c[1], c[2])}</a:moveTo>` : c[0] === 'L' ? `<a:lnTo>${pt(c[1], c[2])}</a:lnTo>` : `<a:cubicBezTo>${pt(c[1], c[2])}${pt(c[3], c[4])}${pt(c[5], c[6])}</a:cubicBezTo>`).join('');
    const id = shapeId++;
    return `<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="${251659264 + id}" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="column"><wp:posOffset>${e(x0)}</wp:posOffset></wp:positionH><wp:positionV relativeFrom="paragraph"><wp:posOffset>${e(y0)}</wp:posOffset></wp:positionV><wp:extent cx="${e(w)}" cy="${e(h)}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="${id}" name="Marca ${id}"/><wp:cNvGraphicFramePr/><a:graphic><a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><wps:wsp><wps:cNvSpPr/><wps:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${e(w)}" cy="${e(h)}"/></a:xfrm><a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="${e(w)}" h="${e(h)}" fill="none">${cmds}</a:path></a:pathLst></a:custGeom><a:noFill/><a:ln w="9525" cap="rnd"><a:solidFill><a:srgbClr val="${INK}"/></a:solidFill><a:round/>${m.arrow ? '<a:tailEnd type="triangle" w="sm" len="sm"/>' : ''}</a:ln></wps:spPr><wps:bodyPr/></wps:wsp></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>`;
  }
  let DRAW = true;
  // listas con algún número al lado de un título: ese renglón no puede usar la numeración de Word, así que toda la lista va escrita
  let numTexto = {};
  function buscarNum(ls) { for (const l of ls) { if (l.type === 'tbl') l.rows.forEach(r => r.forEach(buscarNum)); else if (l.side && l.mark && l.mark.abs === 'num') numTexto[l.mark.numId] = 0; } }
  const SYM = { section: ['Wingdings', 'F0D8'], bullet: ['Symbol', 'F0B7'], tilde: ['Symbol', 'F07E'], diamond: ['Wingdings', 'F077'], square: ['Wingdings', 'F0A7'] };
  function marcaRun(m) {
    if (m.abs === 'num') return runXml({ t: (++numTexto[m.numId]) + '.' });
    const s = SYM[m.abs]; return s ? `<w:r><w:sym w:font="${s[0]}" w:char="${s[1]}"/></w:r>` : runXml({ t: '-' });
  }
  function pXmlLado(l) {
    const tw = v => Math.round(v * 20), sd = l.side, TAB = '<w:r><w:tab/></w:r>', tabs = []; let out = '';
    const ir = x => { if (x > 0.5) { tabs.push(tw(x)); out += TAB; } };
    if (sd) { if (sd.mark) { ir(sd.x - 18); out += marcaRun(sd.mark); } ir(sd.x); out += sd.runs.map(r => runXml(r)).join(''); }
    if (l.runs.length) { if (l.mark) { ir(l.left - 18); out += marcaRun(l.mark); } ir(l.left); out += l.runs.map(r => runXml(r, l.sz)).join(''); }
    return `<w:p><w:pPr><w:tabs>${[...new Set(tabs)].sort((a, b) => a - b).map(t => `<w:tab w:val="left" w:pos="${t}"/>`).join('')}</w:tabs><w:spacing w:after="0" w:line="259" w:lineRule="auto"/><w:ind w:left="${tw(l.left)}" w:hanging="${tw(l.left)}"/></w:pPr>${DRAW && l.marks ? l.marks.map(markXml).join('') : ''}${out}</w:p>`;
  }
  function pXml(l) {
    if (l.side || (l.mark && l.mark.abs === 'num' && l.mark.numId in numTexto)) return pXmlLado(l);
    const tw = v => Math.round(v * 20);
    let num = '', ind = `<w:ind w:left="${tw(l.left)}"/>`;
    if (l.mark) {
      const id = l.mark.abs === 'num' ? l.mark.numId : ABS[l.mark.abs];
      num = `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${id}"/></w:numPr>`;
      ind = `<w:ind w:left="${tw(l.left)}" w:hanging="360"/>`;
    }
    const jc = l.align === 'center' ? '<w:jc w:val="center"/>' : '';
    return `<w:p><w:pPr>${num}<w:spacing w:after="0" w:line="259" w:lineRule="auto"/>${ind}${jc}</w:pPr>${DRAW && l.marks ? l.marks.map(markXml).join('') : ''}${(l.runs || []).map(r => runXml(r, l.sz)).join('')}</w:p>`;
  }
  let IMAGES = {}, usedImgs = [];
  function imgXml(l) {
    const im = IMAGES[l.id];
    if (!im || !im.bytes) return '';
    let k = usedImgs.indexOf(l.id); if (k < 0) k = usedImgs.push(l.id) - 1;
    const E = 12700, cx = Math.round(l.w * E), cy = Math.round(l.h * E), id = 900 + shapeId++;
    return `<w:p><w:pPr><w:spacing w:after="0"/><w:ind w:left="${Math.round(l.left * 20)}"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${id}" name="Immagine ${l.id}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${id}" name="img${l.id}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdImg${k}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
  }
  const linesXml = lines => lines.map(l => l.type === 'tbl' ? tblXml(l) : l.type === 'img' ? imgXml(l) : pXml(l)).join('');
  function tblXml(t) {
    const cw_ = Math.round(t.colW * 20), n = t.n;
    const cell = inner => `<w:tc><w:tcPr><w:tcW w:w="${cw_}" w:type="dxa"/></w:tcPr>${inner || '<w:p/>'}</w:tc>`;
    const head = t.header ? `<w:tr>${t.header.map(h => cell(pXml({ left: 0, align: 'center', sz: P.pt * 2 + 2, runs: styled(parseInline(h), true, false) }))).join('')}</w:tr>` : '';
    const body = t.rows.map(r => `<w:tr>${r.map(c => cell(linesXml(c) + (!c.length || c[c.length - 1].type === 'tbl' ? '<w:p><w:pPr><w:spacing w:after="0"/></w:pPr></w:p>' : ''))).join('')}</w:tr>`).join('');
    const b = v => `<w:${v} w:val="single" w:sz="4" w:space="0" w:color="auto"/>`;
    return `<w:tbl><w:tblPr><w:tblW w:w="${cw_ * n}" w:type="dxa"/><w:tblInd w:w="${Math.round(t.ind * 20)}" w:type="dxa"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(b).join('')}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${Array(n).fill(`<w:gridCol w:w="${cw_}"/>`).join('')}</w:tblGrid>${head}${body}</w:tbl>`;
  }
  function numberingXml(reg) {
    const lvl = (fmt, txt, font, left) => `<w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${txt}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${left}" w:hanging="360"/></w:pPr>${font ? `<w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:hint="default"/></w:rPr>` : ''}</w:lvl>`;
    const abs = [
      [1, lvl('bullet', '', 'Wingdings', 720)],
      [2, lvl('bullet', '-', P.font, 720)],
      [3, lvl('bullet', '', 'Symbol', 1440)],
      [4, lvl('decimal', '%1.', '', 1440)],
      [5, lvl('bullet', '', 'Symbol', 720)],
      [6, lvl('bullet', '', 'Wingdings', 720)],
      [7, lvl('bullet', '', 'Wingdings', 1440)],
    ].map(([i, l]) => `<w:abstractNum w:abstractNumId="${i}"><w:multiLevelType w:val="singleLevel"/>${l}</w:abstractNum>`).join('');
    const nums = [1, 2, 3, 5, 6, 7].map(i => `<w:num w:numId="${i}"><w:abstractNumId w:val="${i}"/></w:num>`).join('') +
      reg.nums.map(id => `<w:num w:numId="${id}"><w:abstractNumId w:val="4"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${abs}${nums}</w:numbering>`;
  }
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" mc:Ignorable="wps"';
  function useProfile(p) { P = PROFILES[p] || PROFILES.calibri; }
  function buildDocx(JSZip, blocks, prof, opts) {
    useProfile(prof); shapeId = 1; DRAW = !(opts && opts.marks === false); IMAGES = (opts && opts.images) || {}; usedImgs = [];
    const reg = registry();
    const lines = layout(blocks, contentW() - 10, 1, reg, true);
    numTexto = {}; buscarNum(lines);
    const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${linesXml(lines)}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="708" w:footer="708" w:gutter="${P.gutter}"/><w:cols w:space="708"/></w:sectPr></w:body></w:document>`;
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${P.font}" w:hAnsi="${P.font}" w:eastAsia="${P.font}" w:cs="Times New Roman"/><w:sz w:val="${P.pt * 2}"/><w:szCs w:val="${P.pt * 2}"/><w:lang w:val="it-IT" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="259" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>`;
    const z = new JSZip();
    z.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="png" ContentType="image/png"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>');
    z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
    z.file('word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>' + usedImgs.map((id, k) => `<Relationship Id="rIdImg${k}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/img${k}.${IMAGES[id].ext === 'png' ? 'png' : 'jpeg'}"/>`).join('') + '</Relationships>');
    usedImgs.forEach((id, k) => z.file(`word/media/img${k}.${IMAGES[id].ext === 'png' ? 'png' : 'jpeg'}`, IMAGES[id].bytes));
    z.file('word/document.xml', doc);
    z.file('word/styles.xml', styles);
    z.file('word/numbering.xml', numberingXml(reg));
    return z;
  }

  // ---- vista previa: mismos espacios, fuente con las métricas de Calibri / Times
  function svgMark(m) {
    const pts = markPts(m);
    const x0 = Math.min(...pts.map(p => p[0])) - 4, y0 = Math.min(...pts.map(p => p[1])) - 4;
    const w = Math.max(...pts.map(p => p[0])) - x0 + 4, h = Math.max(...pts.map(p => p[1])) - y0 + 4;
    const f = (x, y) => `${(x - x0).toFixed(1)} ${(y * P.lh - y0).toFixed(1)}`;
    const d = m.path.map(c => c[0] === 'C' ? `C${f(c[1], c[2])} ${f(c[3], c[4])} ${f(c[5], c[6])}` : `${c[0]}${f(c[1], c[2])}`).join(' ');
    let last = m.path[m.path.length - 1]; const tip = f(last[last.length - 2], last[last.length - 1]).split(' ').map(Number);
    const head = m.arrow ? `<path d="M${tip[0] - 2.2} ${tip[1] - 4}L${tip[0]} ${tip[1]}L${tip[0] + 2.2} ${tip[1] - 4}Z" fill="#3a3a3a"/>` : '';
    return `<svg class="mk-svg" style="left:${x0}pt;top:${y0}pt;width:${w}pt;height:${h}pt" viewBox="0 0 ${w} ${h}"><path d="${d}" fill="none" stroke="#3a3a3a" stroke-width=".75" stroke-linecap="round"/>${head}</svg>`;
  }
  function previewHtml(blocks, prof, opts) {
    useProfile(prof); DRAW = !(opts && opts.marks === false); IMAGES = (opts && opts.images) || {};
    const reg = registry();
    const lines = layout(blocks, contentW() - 10, 1, reg, true);
    const counters = {};
    const runH = r => r.t.split(ARROW).map(esc).join('<span class="ar">➔</span>');
    const refs = [], rid = ref => { let k = refs.indexOf(ref); if (k < 0) k = refs.push(ref) - 1; return k; };
    const oneRun = r => (r.b || r.u || r.i) ? `<span style="${r.b ? 'font-weight:700;' : ''}${r.i ? 'font-style:italic;' : ''}${r.u ? 'text-decoration:underline;' : ''}">${runH(r)}</span>` : runH(r);
    const runsH = runs => { let out = '', open = null; for (const r of runs || []) { const rf = r.ref || null; if (rf !== open) { if (open) out += '</span>'; if (rf) out += `<span class="fx" data-r="${rid(rf)}">`; open = rf; } out += oneRun(r); } return out + (open ? '</span>' : ''); };
    const markH = m => {
      if (!m) return '';
      if (m.abs === 'num') { counters[m.numId] = (counters[m.numId] || 0) + 1; return `<i class="mk">${counters[m.numId]}.</i>`; }
      return `<i class="mk">${{ section: '➢', dash: '-', bullet: '•', tilde: '~', diamond: '⬧', square: '▪' }[m.abs]}</i>`;
    };
    const bi = l => (l.bi != null && l.bi >= 0 ? ` data-bi="${l.bi}"` : '');
    const render = ls => ls.map(l => {
      if (l.type === 'img') { const im = IMAGES[l.id]; return `<div class="ln im"${bi(l)} style="padding-left:${l.left}pt">${im && im.src ? `<img alt="Imagen ${l.id}" src="${im.src}" style="width:${l.w}pt;height:${l.h}pt">` : `<span class="imx">imagen ${esc(String(l.id))} no disponible</span>`}</div>`; }
      if (l.type === 'tbl') {
        const head = l.header ? `<tr>${l.header.map((h, hi) => `<th data-r="${rid(l.headRefs[hi])}">${runsH(refd(parseInline(h), l.headRefs[hi]))}</th>`).join('')}</tr>` : '';
        return `<table class="bx"${bi(l)} style="margin-left:${l.ind}pt;width:${l.colW * l.n}pt">${head}${l.rows.map((r, ri) => `<tr>${r.map((c, ci) => { const rf = l.cellRefs && l.cellRefs[ri] && l.cellRefs[ri][ci]; return `<td style="width:${l.colW}pt"${rf ? ` data-r="${rid(rf)}"` : ''}>${render(c) || '&#8203;'}</td>`; }).join('')}</tr>`).join('')}</table>`;
      }
      const lado = l.side ? `<span class="lado"${bi(l.side)} style="left:${l.side.x}pt">${markH(l.side.mark)}${runsH(l.side.runs)}</span>` : '';
      return `<div class="ln"${bi(l)} style="padding-left:${l.left}pt${l.align === 'center' ? ';text-align:center' : ''}">${lado}${markH(l.mark)}${DRAW && l.marks ? l.marks.map(svgMark).join('') : ''}${runsH(l.runs) || '&#8203;'}</div>`;
    }).join('');
    return { html: render(lines), refs, font: P.css, pt: P.pt, lh: P.lh / P.pt, gutter: P.gutter / 20 };
  }

  // posiciones de cada fragmento (para comparar con sus Word y medir estilo)
  function positions(blocks, prof) {
    useProfile(prof);
    const out = [];
    const walk = ls => ls.forEach(l => {
      if (l.type === 'img') return; if (l.type === 'tbl') return l.rows.forEach(r => r.forEach(walk));
      let x = l.left, cur = null;
      for (const r of l.runs || []) {
        const w = width([r]);
        if (!r.t.trim()) { cur = null; x += w; continue; }
        if (!cur) { cur = { t: '', x }; out.push(cur); }
        cur.t += r.t; x += w;
      }
    });
    walk(layout(blocks, contentW() - 10, 1, registry(), false));
    return out;
  }
  const api = { layout, buildDocx, previewHtml, parseInline, useProfile, positions };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.VEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
