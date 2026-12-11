/* Czytnik plików Excel (.xlsx) bez zewnętrznych bibliotek.
   XLSX to archiwum ZIP z plikami XML – rozpakowujemy je w przeglądarce. */
const Excel = (() => {
  async function inflateRaw(bytes) {
    const ds = new DecompressionStream('deflate-raw');
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function unzip(arrayBuffer) {
    const u8 = new Uint8Array(arrayBuffer);
    const dv = new DataView(arrayBuffer);
    let eocd = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 70000); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('To nie jest poprawny plik .xlsx');
    const count = dv.getUint16(eocd + 10, true);
    let p = dv.getUint32(eocd + 16, true);
    const dec = new TextDecoder('utf-8');
    const files = {};
    for (let n = 0; n < count; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true);
      const compSize = dv.getUint32(p + 20, true);
      const nameLen = dv.getUint16(p + 28, true);
      const extraLen = dv.getUint16(p + 30, true);
      const commentLen = dv.getUint16(p + 32, true);
      const localOff = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nameLen));
      const lNameLen = dv.getUint16(localOff + 26, true);
      const lExtraLen = dv.getUint16(localOff + 28, true);
      const start = localOff + 30 + lNameLen + lExtraLen;
      const data = u8.subarray(start, start + compSize);
      files[name] = { method, data };
      p += 46 + nameLen + extraLen + commentLen;
    }
    const out = {};
    for (const [name, f] of Object.entries(files)) {
      if (!/\.(xml|rels)$/i.test(name)) continue;
      const raw = f.method === 0 ? f.data : await inflateRaw(f.data);
      out[name] = dec.decode(raw);
    }
    return out;
  }

  function colIndex(ref) {
    const letters = ref.replace(/\d+/g, '');
    let n = 0;
    for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
    return n - 1;
  }

  function byTag(node, tag) { return Array.from(node.getElementsByTagNameNS('*', tag)); }

  async function readWorkbook(arrayBuffer) {
    const files = await unzip(arrayBuffer);
    const parser = new DOMParser();
    const xml = s => parser.parseFromString(s, 'application/xml');
    const shared = [];
    if (files['xl/sharedStrings.xml']) {
      for (const si of byTag(xml(files['xl/sharedStrings.xml']), 'si')) {
        shared.push(byTag(si, 't').map(t => t.textContent).join(''));
      }
    }
    const wb = xml(files['xl/workbook.xml']);
    const rels = {};
    if (files['xl/_rels/workbook.xml.rels']) {
      for (const r of byTag(xml(files['xl/_rels/workbook.xml.rels']), 'Relationship')) {
        rels[r.getAttribute('Id')] = r.getAttribute('Target');
      }
    }
    const sheets = [];
    byTag(wb, 'sheet').forEach((s, i) => {
      const rid = s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
      let target = rels[rid] || `worksheets/sheet${i + 1}.xml`;
      target = target.replace(/^\/?xl\//, '');
      const path = 'xl/' + target.replace(/^\//, '');
      const src = files[path];
      if (!src) return;
      const doc = xml(src);
      const rows = [];
      for (const row of byTag(doc, 'row')) {
        const r = parseInt(row.getAttribute('r'), 10) - 1;
        const arr = [];
        for (const c of byTag(row, 'c')) {
          const ref = c.getAttribute('r');
          const t = c.getAttribute('t');
          const vEl = byTag(c, 'v')[0];
          let v = vEl ? vEl.textContent : null;
          if (t === 's' && v != null) v = shared[parseInt(v, 10)];
          else if (t === 'inlineStr') v = byTag(c, 't').map(x => x.textContent).join('');
          else if (v != null && t !== 'str' && t !== 'b' && v !== '' && !isNaN(Number(v))) v = Number(v);
          if (v != null && v !== '') arr[colIndex(ref)] = v;
        }
        rows[r] = arr;
      }
      sheets.push({ name: s.getAttribute('name'), rows });
    });
    return sheets;
  }

  const txt = v => (v == null ? '' : String(v)).trim();
  const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };

  function findHeader(rows, tests, required) {
    for (let r = 0; r < Math.min(rows.length, 30); r++) {
      const row = rows[r] || [];
      const map = {};
      for (const [key, re] of Object.entries(tests)) {
        const idx = row.findIndex(c => c != null && String(c).length < 60 && re.test(String(c)));
        if (idx >= 0) map[key] = idx;
      }
      if (map[required] != null && Object.keys(map).length >= Math.min(3, Object.keys(tests).length)) return { row: r, map };
    }
    return null;
  }

  const DAYS = ['poniedzia', 'wtor', 'środ', 'czwart', 'piąt', 'sobot', 'niedziel'];
  function dayIndex(s) {
    const l = txt(s).toLowerCase();
    return DAYS.findIndex(d => l.startsWith(d));
  }

  function interpret(sheets, fileName) {
    const out = { fileName: fileName || '', importedAt: new Date().toISOString(), title: '', goalText: '',
      recipes: [], planRows: [], rules: [], habits: [], targets: null, profile: {} };
    const CAT = [['breakfast', /breakfast|śniad|sniad/i], ['lunch', /lunch|obiad/i], ['dinner', /dinner|kolac/i], ['snack', /snack|przek/i]];
    for (const sh of sheets) {
      const cat = (CAT.find(([, re]) => re.test(sh.name)) || [])[0];
      if (cat) {
        const h = findHeader(sh.rows, { id: /^id$/i, name: /nazwa/i, desc: /składnik|opis/i, time: /czas/i, kcal: /kcal/i, p: /białk/i, c: /węgl/i, f: /tłuszcz/i, fav: /ulubion/i }, 'name');
        if (!h) continue;
        const m = h.map;
        for (let r = h.row + 1; r < sh.rows.length; r++) {
          const row = sh.rows[r];
          if (!row || !txt(row[m.name])) continue;
          const id = m.id != null && row[m.id] != null ? txt(row[m.id]) : String(r);
          out.recipes.push({
            id: `x-${cat}-${id}`, cat, name: txt(row[m.name]), desc: txt(row[m.desc]),
            time: txt(row[m.time]), kcal: num(row[m.kcal]) || 0, p: num(row[m.p]) || 0,
            c: num(row[m.c]) || 0, f: num(row[m.f]) || 0, fav: /tak/i.test(txt(row[m.fav])), src: 'excel'
          });
        }
      } else if (/plan|trening/i.test(sh.name)) {
        const h = findHeader(sh.rows, { day: /dzie/i, focus: /trening|fokus/i, ex: /ćwiczen/i, sr: /serie/i, rest: /przerw/i, tip: /wskaz/i }, 'ex');
        if (!h) continue;
        const m = h.map;
        let curDay = -1, focus = {};
        for (let r = h.row + 1; r < sh.rows.length; r++) {
          const row = sh.rows[r];
          if (!row || !txt(row[m.ex])) continue;
          const di = dayIndex(row[m.day]);
          if (di >= 0) curDay = di;
          if (curDay < 0) continue;
          const f = txt(row[m.focus]);
          if (f && (!focus[curDay] || f.length > focus[curDay].length)) focus[curDay] = f;
          out.planRows.push({
            dayIndex: curDay, focus: f, exercise: txt(row[m.ex]).replace(/^\d+\.\s*/, ''),
            setsReps: txt(row[m.sr]), rest: txt(row[m.rest]), tip: txt(row[m.tip])
          });
        }
        out.planRows.forEach(p => { p.focus = focus[p.dayIndex] || p.focus; });
      } else {
        const rows = sh.rows;
        const title = txt((rows[0] || [])[0]);
        if (title) out.title = title;
        const hw = title.match(/(\d{3})\s*cm\s*\/\s*(\d{2,3}(?:[.,]\d)?)\s*kg/i);
        if (hw) { out.profile.height = num(hw[1]); out.profile.weight = num(hw[2]); }
        const goal = txt((rows[1] || [])[0]);
        if (goal) out.goalText = goal;
        const hdr = findHeader(rows, { kcal: /^kcal$/i, p: /białk/i, c: /węgl/i, f: /tłuszcz/i }, 'kcal');
        for (let r = 0; r < rows.length; r++) {
          const row = rows[r] || [];
          const a = txt(row[0]);
          if (hdr && /cel dzienny/i.test(a)) {
            const t = { kcal: num(row[hdr.map.kcal]), protein: num(row[hdr.map.p]), carbs: num(row[hdr.map.c]), fat: num(row[hdr.map.f]) };
            if (t.kcal) out.targets = t;
          }
          if (/^\d\.\s/.test(a)) {
            const text = row.slice(1).map(txt).filter(Boolean).join(' ');
            if (text) out.rules.push({ title: a.replace(/^\d\.\s*/, '').replace(/^['"„]|['"”]$/g, ''), text });
          }
        }
        const hh = rows.findIndex(row => row && /nawyk/i.test(txt(row[0])));
        if (hh >= 0) {
          for (let r = hh + 1; r < rows.length; r++) {
            const a = txt((rows[r] || [])[0]);
            if (!a) continue;
            if (/waga/i.test(a)) break;
            out.habits.push(a);
          }
        }
      }
    }
    return out;
  }

  async function importFile(arrayBuffer, fileName) {
    const sheets = await readWorkbook(arrayBuffer);
    return interpret(sheets, fileName);
  }

  function base64ToBuffer(b64) {
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8.buffer;
  }

  return { importFile, base64ToBuffer, readWorkbook, interpret };
})();
