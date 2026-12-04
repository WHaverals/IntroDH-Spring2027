// Each body cell of a table gets its column's heading as data-label. The styles use it to keep
// Date and Due columns on one line, and to show tables of four or more columns as label | value
// rows on phones (.prose table in global.css). Run by PageLayout on the rendered page; the
// Markdown processor writes tables as plain <table><thead><tr><th>…<tbody><tr><td>…, which is
// all this reads.

const plain = (html: string) => html.replace(/<[^>]+>/g, '').trim().replace(/"/g, '&quot;');

export function labelTables(html: string): string {
  return html.replace(/<table[\s>][\s\S]*?<\/table>/g, (table) => {
    const head = table.match(/<thead[\s>][\s\S]*?<\/thead>/)?.[0] ?? '';
    const labels = [...head.matchAll(/<th(?:\s[^>]*)?>([\s\S]*?)<\/th>/g)].map((m) => plain(m[1]));
    return table.replace(/<tr(?:\s[^>]*)?>[\s\S]*?<\/tr>/g, (row) => {
      let i = 0;
      return row.replace(/<td(?=[\s>])/g, () => `<td data-label="${labels[i++] ?? ''}"`);
    });
  });
}
