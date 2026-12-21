// A small RFC 4180 reader: quoted fields, doubled quotes, CRLF or LF, commas and newlines inside quotes.

/** Parse CSV text into an array of string arrays. Throws when a quoted field never closes. */
export function parseRows(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"' && field === '') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      rows.push(row); row = [];
    } else field += c;
  }
  if (quoted) throw new Error('CSV ended inside a quoted field');
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length > 1 || r[0] !== '');
}

/** Parse CSV text into objects keyed by the header row. Throws when a row has the wrong number of cells. */
export function parseCsv(text, label = 'CSV') {
  const [header, ...rows] = parseRows(text);
  if (!header) throw new Error(`${label} is empty`);
  return rows.map((r, i) => {
    if (r.length !== header.length) {
      throw new Error(`${label}: row ${i + 2} has ${r.length} cells, the header has ${header.length}`);
    }
    return Object.fromEntries(header.map((h, k) => [h, r[k]]));
  });
}

/** Cells that hold several values separate them with " | ". */
export const splitCell = (cell) => (cell || '').split(' | ').map((s) => s.trim()).filter(Boolean);
