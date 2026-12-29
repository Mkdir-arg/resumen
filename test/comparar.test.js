const test = require('node:test'), assert = require('node:assert/strict');
const E = require('../public/engine.js'), JSZip = require('../public/vendor/jszip.min.js'), C = require('../public/comparar.js');
const HOJA = [{ title: 'LA CONSULENZA' }, { heading: 'OBIETTIVI:' }, { item: 'diagnosi del paziente' }, { item: { t: 'supporto x', c: ['pz', 'famiglia'] } }, { item: 'primo', mark: 'num' }, { item: 'secondo', mark: 'num' }, { box: [{ title: 'A', blocks: [{ tree: 'rischio 50%' }] }, { title: 'B', blocks: [{ tree: 'rischio 25%' }] }] }];
const copia = x => JSON.parse(JSON.stringify(x));
const partes = async (blocks) => { const z = E.buildDocx(JSZip, copia(blocks), 'calibri', { marks: true, images: {} }); const l = async n => z.file(n).async('string'); return { doc: await l('word/document.xml'), num: await l('word/numbering.xml'), est: await l('word/styles.xml') }; };
const lineas = async b => C.lineas(await partes(b));

test('lee los renglones del Word con guiones, formato y celdas', async () => {
  const l = (await lineas(HOJA)).join('\n');
  assert.match(l, /OBIETTIVI:/); assert.match(l, /- diagnosi del paziente/); assert.match(l, /n\. primo/); assert.match(l, /\[celda 2\].*rischio 25%/);
});
test('dos Word iguales no tienen diferencias', async () => {
  assert.deepEqual(C.tramos(await lineas(HOJA), await lineas(HOJA)), []);
});
test('que Word parta el texto en pedazos no cuenta como diferencia', async () => {
  const p = await partes(HOJA), otro = { ...p, doc: p.doc.replace(/<w:r>(<w:rPr>.*?<\/w:rPr>)?<w:t([^>]*)>diagnosi del paziente<\/w:t><\/w:r>/, (m, f = '', a) => `<w:proofErr w:type="spellStart"/><w:r w:rsidR="00A1">${f}<w:t${a}>diagnosi </w:t></w:r><w:r>${f}<w:t${a}>del paziente</w:t></w:r>`) };
  assert.notEqual(otro.doc, p.doc); assert.deepEqual(C.tramos(C.lineas(p), C.lineas(otro)), []);
});
test('muestra antes y después de una palabra cambiada', async () => {
  const b = copia(HOJA); b[2].item = 'diagnosi del pz';
  const t = C.tramos(await lineas(HOJA), await lineas(b));
  assert.equal(t.length, 1); assert.match(t[0].menos[0], /paziente/); assert.match(t[0].mas[0], /del pz/); assert.match(t[0].previa, /OBIETTIVI/);
});
test('nota un título corrido hacia el margen', async () => {
  const b = copia(HOJA); b[1].margine = true;
  const t = C.tramos(await lineas(HOJA), await lineas(b));
  assert.equal(t.length, 1); assert.match(t[0].mas[0], /OBIETTIVI/); assert.notEqual(t[0].mas[0], t[0].menos[0]);
});
test('nota negrita, color, resaltado y tamaño puestos a mano', async () => {
  const p = await partes(HOJA), otro = { ...p, doc: p.doc.replace(/<w:r>(<w:rPr>.*?<\/w:rPr>)?(<w:t[^>]*>diagnosi del paziente)/, '<w:r><w:rPr><w:b/><w:color w:val="FF0000"/><w:sz w:val="32"/><w:highlight w:val="yellow"/></w:rPr>$2') };
  const [t] = C.tramos(C.lineas(p), C.lineas(otro));
  assert.match(t.mas[0], /negrita/); assert.match(t.mas[0], /FF0000/); assert.match(t.mas[0], /yellow/); assert.match(t.mas[0], /16 pt/);
});
test('ignora lo borrado con control de cambios y toma lo insertado', () => {
  const w = c => ({ doc: `<w:document><w:body><w:p>${c}</w:p></w:body></w:document>`, num: '', est: '' });
  assert.deepEqual(C.lineas(w('<w:r><w:t>a &amp; b</w:t></w:r><w:del><w:r><w:delText>viejo</w:delText></w:r></w:del><w:moveFrom><w:r><w:t>movido</w:t></w:r></w:moveFrom><w:ins><w:r><w:t xml:space="preserve"> nuevo</w:t></w:r></w:ins>')), ['(0) a & b nuevo']);
});
test('reconoce que un Word es de otro resumen', async () => {
  assert.ok(C.parecido(await lineas(HOJA), await lineas(HOJA)) === 1);
  assert.ok(C.parecido(await lineas(HOJA), await lineas([{ title: 'ALTRO' }, { item: 'cosa diversa' }, { tree: 'niente in comune' }])) < .2);
});
test('dos renglones seguidos corregidos son dos cambios', () => {
  const t = C.tramos(['(0) A', '(1) - non sospendere', '(1) - calcolo del rischio', '(0) B'], ['(0) A', '(1) - non {color FF0000: sospendere}', '(1) - calcolo del rischio in base', '(0) B'], true);
  assert.deepEqual(t.map(x => [x.menos.length, x.mas.length]), [[1, 1], [1, 1]]); assert.equal(t[1].previa, '(1) - non sospendere');
  assert.equal(C.tramos(['uno', 'dos'], ['tre', 'quattro'], true).length, 1, 'si no se parecen, es un solo reemplazo');
});
