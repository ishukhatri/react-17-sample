/**
 * HeavyChart - Lazy loaded component
 *
 * This component is loaded via React.lazy() only when needed.
 * Demonstrates code splitting with Suspense in React 17.
 *
 * React 17: Suspense + lazy for code splitting (not data fetching)
 * React 18: Suspense works with Suspense-compatible data fetching too
 */
import { useState, useMemo } from 'react';

// Simulated "heavy" data computation
function generateChartData(points = 12) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return months.slice(0, points).map((month, i) => ({
    month,
    react17: Math.floor(40 + Math.random() * 40),
    react18: Math.floor(50 + Math.random() * 50),
  }));
}

function BarChart({ data, maxValue }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120, padding: '0 8px' }}>
      {data.map((d) => (
        <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', width: '100%', justifyContent: 'center' }}>
            <div
              title={`React 17: ${d.react17}`}
              style={{
                width: '45%',
                height: `${(d.react17 / maxValue) * 100}px`,
                background: '#60a5fa',
                borderRadius: '2px 2px 0 0',
                transition: 'height 0.5s ease',
              }}
            />
            <div
              title={`React 18: ${d.react18}`}
              style={{
                width: '45%',
                height: `${(d.react18 / maxValue) * 100}px`,
                background: '#34d399',
                borderRadius: '2px 2px 0 0',
                transition: 'height 0.5s ease',
              }}
            />
          </div>
          <span style={{ fontSize: 9, color: 'var(--text-secondary)' }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}

function HeavyChart() {
  const [dataPoints, setDataPoints] = useState(8);

  // useMemo to avoid regenerating on every render
  const chartData = useMemo(() => generateChartData(dataPoints), [dataPoints]);
  const maxValue = useMemo(() => Math.max(...chartData.flatMap(d => [d.react17, d.react18])), [chartData]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 12, fontSize: 12 }}>
          <span><span style={{ color: '#60a5fa' }}>■</span> React 17</span>
          <span><span style={{ color: '#34d399' }}>■</span> React 18</span>
        </div>
        <select
          value={dataPoints}
          onChange={e => setDataPoints(Number(e.target.value))}
          style={{ fontSize: 12, padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
        >
          {[4, 6, 8, 10, 12].map(n => (
            <option key={n} value={n}>{n} months</option>
          ))}
        </select>
      </div>

      <BarChart data={chartData} maxValue={maxValue} />

      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8, textAlign: 'center' }}>
        Lazy loaded chart component — loaded on demand via React.lazy()
      </p>
    </div>
  );
}

export default HeavyChart;
