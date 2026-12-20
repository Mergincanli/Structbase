// Run 3 Commons check: helpers for the Wikimedia Commons API, to evaluate in a commons.wikimedia.org tab
// of the built-in browser (same-origin fetch; the container cannot reach Commons). Prepared 20 Dec 2026.
// Paste the whole file once per tab. Jobs run in the background, one request at a time, and keep their
// output in window.SBOUT; read progress with SB.status() and output with SB.out(job, from, count).
// The hidden browser pane throttles timers, so setTimeout is made to fire at once; the jobs use no timers.
(() => {
  window.setTimeout = (fn, ms, ...a) => { Promise.resolve().then(() => (typeof fn === 'function' ? fn(...a) : 0)); return 0; };
  const API = '/w/api.php';
  const HDR = { 'Api-User-Agent': 'StructbaseLibraryCheck/1.0 (reference research; serial read-only requests)' };
  window.SBOUT = window.SBOUT || {};
  window.SBSTATE = window.SBSTATE || {};
  const OLD_MIN = 1839, OLD_MAX = 1945, LATE_MIN = 1930;
  const HIST = /histor|archiv|old (photo|view|postcard|map)|postcards?|ansichtskart|pohlednic|pocztówk|képeslap|razglednic|dopisnic|fortepan|before 19|in the 1[89]\d0s|\b1[89]\d\d\b|interwar|world war|1939|1944|1945|drawings|engravings|lithograph|plans of|NAC|Narodowe Archiwum|Rijksmuseum|Gemeindebau/i;

  async function get(params) {
    const qs = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params });
    let last;
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch(API + '?' + qs.toString(), { headers: HDR, credentials: 'omit' });
        if (!r.ok) { last = 'HTTP ' + r.status; continue; }
        const j = await r.json();
        if (j.error) { last = 'API ' + j.error.code; continue; }
        return j;
      } catch (e) { last = String(e); }
    }
    throw new Error(last || 'failed');
  }
  // Follows "continue" until done, merging page data by title. limit: stop after this many pages (generators).
  async function getAll(params, limit) {
    const pages = new Map(); let cont = {}; const extra = { normalized: [], redirects: [] };
    for (let n = 0; n < 60; n++) {
      const j = await get({ ...params, ...cont });
      for (const k of ['normalized', 'redirects']) if (j.query && j.query[k]) extra[k].push(...j.query[k]);
      for (const p of (j.query && j.query.pages) || []) {
        const o = pages.get(p.title) || {};
        for (const [k, v] of Object.entries(p)) {
          if (Array.isArray(v) && Array.isArray(o[k])) o[k] = o[k].concat(v); else o[k] = v;
        }
        pages.set(p.title, o);
      }
      if (!j.continue || (limit && pages.size >= limit && !Object.keys(j.continue).some(k => k !== 'continue' && !k.startsWith('g')))) break;
      cont = j.continue;
    }
    return { pages, ...extra };
  }
  const T = t => (t.startsWith('Category:') || t.startsWith('File:') ? t : 'Category:' + t);
  const bare = t => t.replace(/^(Category|File):/, '');
  const clean = s => String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/[|^\n\r]+/g, ' ').replace(/\s+/g, ' ').trim();
  const years = s => (clean(s).match(/(?<!\d)(1[5-9]\d\d|20\d\d)(?!\d)/g) || []).map(Number);

  // info: exists, file and subcategory counts, non-hidden parents; empty ones get their page text read
  // for a {{Category redirect}} target. Line: title|state|files|subcats|parents (; )
  async function info(titles, out, st) {
    for (let i = 0; i < titles.length; i += 50) {
      const batch = titles.slice(i, i + 50).map(T);
      const r = await getAll({ prop: 'categoryinfo|categories', clshow: '!hidden', cllimit: 'max', redirects: '1', titles: batch.join('|') });
      const norm = new Map(r.normalized.map(n => [n.from, n.to]));
      const redir = new Map(r.redirects.map(n => [n.from, n.to]));
      const rows = [];
      for (const a of batch) {
        const n = norm.get(a) || a, tgt = redir.get(n), p = r.pages.get(tgt || n) || { missing: true };
        const ci = p.categoryinfo || { files: 0, subcats: 0 };
        let state = p.missing ? 'missing' : (tgt ? 'hard-redirect:' + bare(tgt) : 'ok');
        if (!p.missing && !ci.files && !ci.subcats) state = 'empty';
        rows.push({ n, page: tgt || n, f: [bare(n), state, ci.files || 0, ci.subcats || 0, clean((p.categories || []).slice(0, 6).map(c => bare(c.title)).join('; '))] });
      }
      const empty = rows.filter(x => x.f[1] === 'empty');
      for (let k = 0; k < empty.length; k += 50) {
        const part = empty.slice(k, k + 50);
        const rr = await getAll({ prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: part.map(x => x.page).join('|') });
        for (const x of part) {
          const p = rr.pages.get(x.page) || {};
          const w = ((((p.revisions || [])[0] || {}).slots || {}).main || {}).content || '';
          const m = w.match(/\{\{\s*(?:Category redirect|Cat redirect|Categoryredirect|Seecat|Category move|Catredirect)\s*\|\s*(?:Category:)?([^|}]+)/i);
          const d = /\{\{\s*(?:Disambig|Category disambiguation|Catdisambig)/i.test(w);
          x.f[1] = m ? 'redirect:' + clean(m[1]) : (d ? 'disambiguation' : 'empty');
        }
      }
      for (const x of rows) out.push(x.f.join('|'));
      st.done = Math.min(titles.length, i + 50);
    }
  }

  // search: category namespace, every word as intitle:, up to 10 hits with counts; if none, a plain search
  // (marked loose). Line: term|mode|hits as title@@files@@subcats joined by ^^
  async function search(terms, out, st) {
    for (const term of terms) {
      const words = term.replace(/[(),„”"“]/g, ' ').split(/\s+/).filter(w => w.length > 0);
      let mode = 'intitle', r;
      const q1 = words.map(w => 'intitle:' + w).join(' ');
      try {
        r = await getAll({ generator: 'search', gsrnamespace: '14', gsrlimit: '10', gsrsearch: q1, prop: 'categoryinfo' }, 10);
        if (!r.pages.size) { mode = 'loose'; r = await getAll({ generator: 'search', gsrnamespace: '14', gsrlimit: '5', gsrsearch: words.join(' '), prop: 'categoryinfo' }, 5); }
        const hits = [...r.pages.values()].sort((a, b) => (a.index || 0) - (b.index || 0))
          .map(p => [clean(bare(p.title)), (p.categoryinfo || {}).files || 0, (p.categoryinfo || {}).subcats || 0].join('@@'));
        out.push([clean(term), hits.length ? mode : 'none', hits.join('^^')].join('|'));
      } catch (e) { out.push([clean(term), 'error ' + clean(e.message), ''].join('|')); }
      st.done++;
    }
  }

  // files: date, caption, size and non-hidden categories of single files.
  // Line: file|state|date field|earliest year|caption (first 160 chars)|categories (; )
  async function files(titles, out, st) {
    for (let i = 0; i < titles.length; i += 50) {
      const batch = titles.slice(i, i + 50).map(t => (t.startsWith('File:') ? t : 'File:' + t));
      const r = await getAll({ prop: 'imageinfo|categories', iiprop: 'extmetadata|size', iiextmetadatafilter: 'DateTimeOriginal|ImageDescription|ObjectName', clshow: '!hidden', cllimit: 'max', redirects: '1', titles: batch.join('|') });
      const norm = new Map(r.normalized.map(n => [n.from, n.to]));
      const redir = new Map(r.redirects.map(n => [n.from, n.to]));
      for (const a of batch) {
        const n = norm.get(a) || a, tgt = redir.get(n), p = r.pages.get(tgt || n) || { missing: true };
        if (!p.imageinfo) { out.push([bare(n), 'missing', '', '', '', ''].join('|')); continue; }
        const m = (p.imageinfo[0] || {}).extmetadata || {};
        const date = clean((m.DateTimeOriginal || {}).value);
        const ys = years(date);
        const cap = clean((m.ImageDescription || {}).value || (m.ObjectName || {}).value).slice(0, 160);
        out.push([bare(n), tgt ? 'redirect:' + bare(tgt) : 'ok', date, ys.length ? Math.min(...ys) : '', cap, (p.categories || []).map(c => clean(bare(c.title))).join('; ')].join('|'));
      }
      st.done = Math.min(titles.length, i + 50);
    }
  }

  // dates: up to 500 files of a category, each file's DateTimeOriginal; files whose earliest year is 1839-1945
  // count as old, 1930-1945 as late. Also lists subcategories whose names suggest old views, with counts.
  // Line: category|files listed|files scanned|old|late|latest old files as year@@title joined by ^^ (up to 3)|subcats as title@@files@@subcats joined by ^^
  async function dates(cats, out, st) {
    for (const cat0 of cats) {
      const cat = T(cat0);
      try {
        let cont = {}, listed = 0, scanned = 0; const old = [];
        for (let n = 0; n < 40 && listed < 500; n++) {
          const j = await get({ generator: 'categorymembers', gcmtitle: cat, gcmtype: 'file', gcmlimit: '50', prop: 'imageinfo', iiprop: 'extmetadata', iiextmetadatafilter: 'DateTimeOriginal', ...cont });
          const pages = (j.query && j.query.pages) || [];
          for (const p of pages) {
            listed++;
            const ii = (p.imageinfo || [])[0];
            if (!ii) continue;
            scanned++;
            const ys = years(((ii.extmetadata || {}).DateTimeOriginal || {}).value);
            if (!ys.length) continue;
            const y = Math.min(...ys);
            if (y >= OLD_MIN && y <= OLD_MAX) old.push([y, bare(p.title)]);
          }
          if (!j.continue) break;
          cont = j.continue;
        }
        const late = old.filter(([y]) => y >= LATE_MIN).length;
        old.sort((a, b) => b[0] - a[0] || a[1].localeCompare(b[1]));
        let subs = [];
        const names = [];
        // list=categorymembers puts its results in query.categorymembers, not in pages
        const sj = await get({ list: 'categorymembers', cmtitle: cat, cmtype: 'subcat', cmlimit: '500' });
        for (const c of (sj.query && sj.query.categorymembers) || []) if (HIST.test(c.title)) names.push(c.title);
        if (names.length) {
          const ri = await getAll({ prop: 'categoryinfo', titles: names.slice(0, 5).join('|') });
          subs = [...ri.pages.values()].map(p => [clean(bare(p.title)), (p.categoryinfo || {}).files || 0, (p.categoryinfo || {}).subcats || 0].join('@@'));
        }
        out.push([bare(cat), listed, scanned, old.length, late, old.slice(0, 3).map(([y, t]) => y + '@@' + clean(t)).join('^^'), subs.join('^^')].join('|'));
      } catch (e) { out.push([bare(cat), 'error ' + clean(e.message), '', '', '', '', ''].join('|')); }
      st.done++;
    }
  }

  const JOBS = { info, search, files, dates };
  window.SB = {
    run(name, job, items) {
      if (window.SBSTATE[name] && window.SBSTATE[name].running) return 'already running: ' + name;
      const out = (window.SBOUT[name] = []);
      const st = (window.SBSTATE[name] = { job, total: items.length, done: 0, running: true, started: new Date().toISOString() });
      window.SBP = window.SBP || {};
      window.SBP[name] = JOBS[job](items, out, st).then(() => { st.running = false; st.ended = new Date().toISOString(); },
        e => { st.running = false; st.error = String(e); st.ended = new Date().toISOString(); });
      return 'started ' + name + ': ' + items.length + ' items';
    },
    // runs several jobs one after another: steps = [[name, job, items], ...]
    chain(steps) {
      window.SBCHAIN = (async () => { for (const [name, job, items] of steps) { SB.run(name, job, items); await window.SBP[name]; } })();
      return 'chain started: ' + steps.map(s => s[0] + ' (' + s[2].length + ')').join(', ');
    },
    status() { return JSON.stringify(window.SBSTATE); },
    out(name, from = 0, count = 60) { const o = window.SBOUT[name] || []; return o.slice(from, from + count).join('\n') + '\n#lines ' + from + '-' + Math.min(o.length, from + count) + ' of ' + o.length; },
  };
  return 'SB ready';
})();
