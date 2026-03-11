/**
 * Render Props Pattern
 *
 * React 17 Feature: Render Props
 * - A component with a prop whose value is a function
 * - The function receives data and returns React elements
 * - Enables component logic sharing (pre-hooks pattern)
 * - Still valid in React 17/18, though custom hooks are often preferred
 */
import { useState, useEffect, useCallback } from 'react';

/**
 * MouseTracker: tracks mouse position via render prop
 * The "render" prop (or children-as-function) receives mouse coordinates
 */
function MouseTracker({ render, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  }, []);

  const renderFn = render || children;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      style={{
        border: '2px dashed var(--border)',
        borderRadius: 6,
        padding: 20,
        minHeight: 100,
        position: 'relative',
        cursor: 'crosshair',
        background: isInside ? 'rgba(0,112,243,0.03)' : 'transparent',
        transition: 'background 0.2s',
      }}
    >
      {renderFn({ ...position, isInside })}
    </div>
  );
}

/**
 * DataFetcher: fetches data and exposes via render prop
 * Demonstrates render props for async state sharing
 */
function DataFetcher({ url, render, children }) {
  const [state, setState] = useState({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true, error: null });

    // Simulate async fetch
    const timer = setTimeout(() => {
      if (!cancelled) {
        setState({
          data: {
            items: ['useCallback', 'useMemo', 'useRef', 'useReducer', 'useContext'],
            fetchedAt: new Date().toLocaleTimeString(),
            source: url,
          },
          loading: false,
          error: null,
        });
      }
    }, 800);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [url]);

  const renderFn = render || children;
  return renderFn(state);
}

export function RenderPropsDemo() {
  const [fetchKey, setFetchKey] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Mouse tracker with children-as-function pattern */}
      <div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
          Move your mouse over the dashed area:
        </p>
        <MouseTracker>
          {({ x, y, isInside }) => (
            <div>
              {isInside ? (
                <span style={{ fontFamily: 'monospace', fontSize: 14 }}>
                  x: <strong>{x}</strong>, y: <strong>{y}</strong>
                </span>
              ) : (
                <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
                  Mouse outside — move inside to track position
                </span>
              )}
            </div>
          )}
        </MouseTracker>
      </div>

      {/* DataFetcher with render prop */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>DataFetcher render prop:</span>
          <button
            className="btn btn-secondary"
            style={{ fontSize: 12 }}
            onClick={() => setFetchKey(k => k + 1)}
          >
            Re-fetch
          </button>
        </div>
        <DataFetcher url={`/api/hooks?v=${fetchKey}`}>
          {({ data, loading, error }) => {
            if (loading) return (
              <div style={{ color: 'var(--text-secondary)', fontSize: 13, padding: 8 }}>
                Loading...
              </div>
            );
            if (error) return (
              <div style={{ color: '#e53e3e', fontSize: 13 }}>Error: {error}</div>
            );
            if (!data) return null;

            return (
              <div style={{ background: 'var(--bg-secondary)', borderRadius: 4, padding: 10 }}>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 6px' }}>
                  Fetched at {data.fetchedAt}
                </p>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {data.items.map(item => (
                    <span key={item} className="feature-tag">{item}</span>
                  ))}
                </div>
              </div>
            );
          }}
        </DataFetcher>
      </div>
    </div>
  );
}

export default RenderPropsDemo;
