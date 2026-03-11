/**
 * React.memo + useMemo + useCallback Demo
 *
 * React 17 Features:
 * - React.memo: HOC for function component memoization
 * - useMemo: memoize computed values
 * - useCallback: memoize functions (stable references)
 * - useDebugValue: show custom hook value in React DevTools
 *
 * Demonstrates when re-renders happen and how to prevent unnecessary ones
 */
import { useState, useMemo, useCallback, memo, useDebugValue } from 'react';

// Custom hook with useDebugValue
function useCounter(initial = 0, step = 1) {
  const [count, setCount] = useState(initial);

  // useDebugValue: shows a label in React DevTools for this hook
  // Only runs in development (or when inspecting in DevTools)
  useDebugValue(count, c => `Count: ${c} (step: ${step})`);

  const increment = useCallback(() => setCount(c => c + step), [step]);
  const decrement = useCallback(() => setCount(c => Math.max(0, c - step)), [step]);
  const reset = useCallback(() => setCount(initial), [initial]);

  return { count, increment, decrement, reset };
}

// Render count tracker (not a React feature, just for demo)
let renderCounts = {};

function getRenderCount(name) {
  renderCounts[name] = (renderCounts[name] || 0) + 1;
  return renderCounts[name];
}

// Without memo: re-renders every time parent renders
function UnmemoizedChild({ label, value }) {
  const renders = getRenderCount(`unmemo-${label}`);
  return (
    <div style={{
      padding: '8px 12px',
      background: '#fee2e2',
      borderRadius: 4,
      fontSize: 13,
      border: '1px solid #fca5a5',
    }}>
      <span>{label}: <strong>{value}</strong></span>
      <span style={{ float: 'right', fontSize: 11, color: '#991b1b' }}>
        renders: {renders}
      </span>
    </div>
  );
}

// With memo: only re-renders when its props change
const MemoizedChild = memo(function MemoizedChild({ label, value }) {
  const renders = getRenderCount(`memo-${label}`);
  return (
    <div style={{
      padding: '8px 12px',
      background: '#dcfce7',
      borderRadius: 4,
      fontSize: 13,
      border: '1px solid #86efac',
    }}>
      <span>{label}: <strong>{value}</strong></span>
      <span style={{ float: 'right', fontSize: 11, color: '#14532d' }}>
        renders: {renders}
      </span>
    </div>
  );
});

// With memo + custom comparison
const MemoWithComparator = memo(
  function MemoWithComparator({ items, label }) {
    const renders = getRenderCount('custom-compare');
    return (
      <div style={{
        padding: '8px 12px',
        background: '#dbeafe',
        borderRadius: 4,
        fontSize: 13,
        border: '1px solid #93c5fd',
      }}>
        <span>{label}: [{items.join(', ')}]</span>
        <span style={{ float: 'right', fontSize: 11, color: '#1d4ed8' }}>
          renders: {renders}
        </span>
      </div>
    );
  },
  // Custom comparison: only re-render if items content changes
  (prevProps, nextProps) =>
    prevProps.items.length === nextProps.items.length &&
    prevProps.items.every((v, i) => v === nextProps.items[i])
);

function MemoDemo() {
  const counter1 = useCounter(0, 1);
  const counter2 = useCounter(10, 5);

  // Force parent re-render
  const [parentRender, setParentRender] = useState(0);

  // useMemo: recompute only when counter1.count or counter2.count changes
  const expensiveSum = useMemo(() => {
    console.log('[useMemo] Computing expensive sum');
    // Simulate expensive computation
    let result = 0;
    for (let i = 0; i <= counter1.count * 100; i++) result += i;
    return result;
  }, [counter1.count]);

  // Stable array reference: only changes when counter2 count changes
  const items = useMemo(() => {
    return Array.from({ length: Math.min(counter2.count, 5) }, (_, i) => i + 1);
  }, [counter2.count]);

  // useCallback: stable reference passed to memo child
  // If we passed an inline function, MemoizedChild would always re-render
  const handleMemoAction = useCallback(() => {
    console.log('Memo action');
  }, []); // stable reference

  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
        <div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 4px' }}>
            Counter 1 (step: 1):
          </p>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button className="btn btn-secondary" onClick={counter1.decrement}>−</button>
            <span style={{ fontFamily: 'monospace', fontSize: 16, minWidth: 30, textAlign: 'center' }}>
              {counter1.count}
            </span>
            <button className="btn btn-primary" onClick={counter1.increment}>+</button>
          </div>
        </div>

        <div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 4px' }}>
            Counter 2 (step: 5):
          </p>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button className="btn btn-secondary" onClick={counter2.decrement}>−</button>
            <span style={{ fontFamily: 'monospace', fontSize: 16, minWidth: 30, textAlign: 'center' }}>
              {counter2.count}
            </span>
            <button className="btn btn-primary" onClick={counter2.increment}>+</button>
          </div>
        </div>

        <div style={{ marginLeft: 'auto' }}>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 4px' }}>
            Force parent re-render:
          </p>
          <button
            className="btn btn-secondary"
            onClick={() => setParentRender(r => r + 1)}
            style={{ fontSize: 12 }}
          >
            Re-render Parent ({parentRender})
          </button>
        </div>
      </div>

      <div style={{ marginBottom: 12, padding: '8px 12px', background: 'var(--bg-secondary)', borderRadius: 4, fontSize: 13 }}>
        <strong>useMemo</strong> expensive sum (counter1-based): <code>{expensiveSum.toLocaleString()}</code>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 4px' }}>
          Render counts — click "Re-render Parent" to see the difference:
        </p>
        <UnmemoizedChild label="No memo (counter1)" value={counter1.count} />
        <MemoizedChild label="React.memo (counter1)" value={counter1.count} onClick={handleMemoAction} />
        <MemoWithComparator label="memo + custom compare (counter2 items)" items={items} />
      </div>

      <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8 }}>
        Note: <code>useDebugValue</code> in <code>useCounter</code> hook — inspect in React DevTools to see it.
      </p>
    </div>
  );
}

export default MemoDemo;
