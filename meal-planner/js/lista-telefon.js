/* Lista zakupów na telefon: lista jest zapisana w samym kodzie QR (w części adresu po „#”,
   której przeglądarka nie wysyła do serwera). Telefon otwiera planer online i pokazuje listę do odhaczania. */
const LISTA_URL = 'https://bochen28.github.io/meal-planner/#/lista/';

const ListaTel = {
  /* items: [{ name, qty, cat }] – cat to numer kategorii z ING_CATS (albo -1) */
  async encode(items, title) {
    const clean = s => String(s == null ? '' : s).replace(/[\t\n\r]+/g, ' ').trim();
    const txt = [clean(title || 'Lista zakupów') + '\t' + (typeof D !== 'undefined' ? D.today() : '')]
      .concat(items.map(i => `${i.cat == null || i.cat < 0 ? '' : i.cat}\t${clean(i.name)}\t${clean(i.qty)}`)).join('\n');
    const bytes = new TextEncoder().encode(txt);
    let out = bytes, tag = '0';
    if (typeof CompressionStream !== 'undefined') {
      try {
        const cs = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        const z = new Uint8Array(await new Response(cs).arrayBuffer());
        if (z.length < bytes.length) { out = z; tag = '1'; }
      } catch (e) { /* zostaje bez kompresji */ }
    }
    let bin = '';
    for (const b of out) bin += String.fromCharCode(b);
    return tag + '.' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },

  async decode(code) {
    const m = /^([01])\.([A-Za-z0-9_-]+)$/.exec(String(code || '').trim());
    if (!m) throw new Error('Nieprawidłowy kod listy');
    const b64 = m[2].replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
    let bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    if (m[1] === '1') {
      const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      bytes = new Uint8Array(await new Response(ds).arrayBuffer());
    }
    const lines = new TextDecoder().decode(bytes).split('\n');
    const [title, date] = (lines.shift() || '').split('\t');
    const items = lines.filter(Boolean).map(l => { const [cat, name, qty] = l.split('\t'); return { cat: cat === '' ? -1 : +cat, name: name || '', qty: qty || '', done: false }; });
    return { title: title || 'Lista zakupów', date: date || '', items };
  },

  asText(items, title) {
    return (title || 'Lista zakupów') + ':\n' + items.map(i => '☐ ' + i.name + (i.qty ? ' – ' + i.qty : '')).join('\n');
  },

  /* Okno z kodem QR */
  async modal(items, title, note) {
    if (!items.length) { UI.toast('Lista jest pusta – nie ma czego wysłać.', 'info'); return; }
    const code = await this.encode(items, title);
    const url = LISTA_URL + code;
    let svg;
    try { svg = QR.svg(url, { ecl: 'M', label: 'Kod QR z listą zakupów' }); }
    catch (e) { UI.toast('Lista jest za długa na jeden kod QR – podziel ją na dwie części.', 'error'); return; }
    const m = UI.modal(`<h3>📱 ${esc(title || 'Lista zakupów')} na telefon</h3>
      <div class="qr-wrap"><div class="qr-box">${svg}</div>
        <div class="qr-side">
          <ol class="qr-how"><li>Otwórz aparat w telefonie i skieruj go na kod.</li><li>Stuknij link, który się pojawi – lista otworzy się w przeglądarce.</li><li>W sklepie odhaczaj, co już masz w koszyku. Lista zostaje w telefonie, nawet bez internetu.</li></ol>
          <p class="muted" style="font-size:13px">${items.length} ${plural(items.length, 'produkt', 'produkty', 'produktów')}${note ? ' · ' + esc(note) : ''}</p>
          <p class="faint" style="font-size:12.5px">🔒 Lista jest zapisana w samym kodzie – nie trafia na żaden serwer.</p>
          <div class="row"><button class="btn small" data-qcopy>🔗 Kopiuj link</button><button class="btn small ghost" data-qtext>📋 Kopiuj jako tekst</button></div>
        </div></div>`, { wide: true, noFocus: true });
    const copy = async (txt, ok) => {
      try { await navigator.clipboard.writeText(txt); UI.toast(ok); }
      catch (e) {
        // schowek niedostępny – pokaż tekst do skopiowania ręcznie
        const w = UI.modal(`<h3>Skopiuj ręcznie</h3><textarea rows="6" readonly style="width:100%">${esc(txt)}</textarea><div class="row end mt"><button class="btn" data-close>Zamknij</button></div>`, { noFocus: true });
        const ta = w.el.querySelector('textarea'); ta.focus(); ta.select();
      }
    };
    m.el.querySelector('[data-qcopy]').onclick = () => copy(url, 'Link skopiowany – wyślij go sobie np. w komunikatorze.');
    m.el.querySelector('[data-qtext]').onclick = () => copy(this.asText(items, title), 'Lista skopiowana jako tekst.');
  }
};

/* Kategoria produktu jako numer z ING_CATS (do grupowania listy w telefonie) */
function catIndex(ingId) {
  const ing = ingId && typeof Ingredients !== 'undefined' ? Ingredients.get(ingId) : null;
  return ing ? ING_CATS.findIndex(c => c[0] === ing.cat) : -1;
}
