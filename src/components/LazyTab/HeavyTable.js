/**
 * HeavyTable - Lazy loaded component
 * Demonstrates React.lazy + Suspense with a data-heavy component
 */
import { useState, useMemo, useCallback } from 'react';

const SAMPLE_DATA = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  feature: [
    'useState', 'useEffect', 'useCallback', 'useMemo', 'useRef',
    'useReducer', 'useContext', 'useLayoutEffect', 'useImperativeHandle', 'useDebugValue',
    'React.memo', 'React.lazy', 'Suspense', 'ErrorBoundary', 'Portals',
    'Fragments', 'Context API', 'forwardRef', 'Render Props', 'HOC',
  ][i],
  react17: ['✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅',
            '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅'][i],
  react18: ['✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅', '✅',
            '✅', '✅', '⬆️', '✅', '✅', '✅', '✅', '✅', '✅', '✅'][i],
  notes: [
    'Identical', 'Identical', 'Identical', 'Identical', 'Identical',
    'Identical', 'Identical', 'Identical', 'Identical', 'Identical',
    'Identical', 'Identical', 'Expanded (data fetching)', 'Identical', 'Identical',
    'Identical', 'Identical', 'Identical', 'Identical', 'Identical',
  ][i],
}));

function HeavyTable() {
  const [sortField, setSortField] = useState('id');
  const [search, setSearch] = useState('');

  const handleSort = useCallback((field) => {
    setSortField(field);
  }, []);

  const rows = useMemo(() => {
    let result = SAMPLE_DATA;
    if (search) {
      result = result.filter(r => r.feature.toLowerCase().includes(search.toLowerCase()));
    }
    return [...result].sort((a, b) =>
      String(a[sortField]).localeCompare(String(b[sortField]))
    );
  }, [sortField, search]);

  const thStyle = (field) => ({
    padding: '8px 10px',
    textAlign: 'left',
    fontSize: 12,
    fontWeight: 600,
    color: sortField === field ? 'var(--accent)' : 'var(--text-secondary)',
    cursor: 'pointer',
    borderBottom: '2px solid var(--border)',
    whiteSpace: 'nowrap',
    userSelect: 'none',
  });

  return (
    <div>
      <input
        type="text"
        placeholder="Search features..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '6px 10px',
          border: '1px solid var(--border)',
          borderRadius: 4,
          fontSize: 13,
          background: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          marginBottom: 10,
        }}
      />
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['feature', 'react17', 'react18', 'notes'].map(col => (
                <th key={col} style={thStyle(col)} onClick={() => handleSort(col)}>
                  {col.charAt(0).toUpperCase() + col.slice(1)}
                  {sortField === col && ' ↑'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--bg-secondary)' }}>
                <td style={{ padding: '6px 10px' }}><code style={{ fontSize: 12 }}>{row.feature}</code></td>
                <td style={{ padding: '6px 10px', textAlign: 'center' }}>{row.react17}</td>
                <td style={{ padding: '6px 10px', textAlign: 'center' }}>{row.react18}</td>
                <td style={{ padding: '6px 10px', color: 'var(--text-secondary)', fontSize: 12 }}>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8, textAlign: 'right' }}>
        {rows.length} of {SAMPLE_DATA.length} features
      </p>
    </div>
  );
}

export default HeavyTable;
