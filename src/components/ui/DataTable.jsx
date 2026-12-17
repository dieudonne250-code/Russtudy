/** Simple responsive table: { head: [...], rows: [[...], ...] }. Cyrillic cells use the .ru style. */
export default function DataTable({ table, caption, firstColumnHeader = true }) {
  const cyr = (v) => /[А-Яа-яЁё]/.test(String(v));
  return (
    <div className="table-wrap">
      <table className="table grammar-table">
        {caption && <caption className="small muted">{caption}</caption>}
        <thead>
          <tr>{table.head.map((h, i) => <th key={i} scope="col" className={cyr(h) ? 'ru' : ''}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (c === 0 && firstColumnHeader
                ? <th key={c} scope="row" className={cyr(cell) ? 'ru' : ''}>{cell}</th>
                : <td key={c} className={cyr(cell) ? 'ru' : ''}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
