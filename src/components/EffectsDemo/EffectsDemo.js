/**
 * Effects Demo
 *
 * React 17 Features:
 * - useEffect: run after render (async, non-blocking)
 * - useLayoutEffect: run after DOM mutations but before paint (sync)
 * - Cleanup functions in effects
 * - Effect dependencies array patterns
 *
 * CRITICAL React 17 vs React 18 Difference:
 * - React 17 StrictMode: effects run ONCE in development
 * - React 18 StrictMode: effects run TWICE (mount → unmount → mount)
 *   to help find bugs with missing cleanup functions
 */
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { useWindowSize } from '../../hooks/useWindowSize';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // useEffect with cleanup: critical for subscriptions/timers
  // React 18 StrictMode will run this mount→unmount→mount to test cleanup
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    }

    // Cleanup: MUST clear interval to prevent memory leaks
    // React 18's double-invoke in StrictMode will expose missing cleanups
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]); // re-run when isRunning changes

  const reset = useCallback(() => {
    setIsRunning(false);
    setSeconds(0);
  }, []);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <div style={{
        fontFamily: 'monospace',
        fontSize: 28,
        fontWeight: 700,
        background: 'var(--bg-secondary)',
        padding: '4px 16px',
        borderRadius: 4,
        minWidth: 80,
        textAlign: 'center',
      }}>
        {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
      </div>
      <button
        className={`btn ${isRunning ? 'btn-danger' : 'btn-primary'}`}
        onClick={() => setIsRunning(r => !r)}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button className="btn btn-secondary" onClick={reset}>Reset</button>
    </div>
  );
}

function LayoutEffectDemo() {
  const boxRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [color, setColor] = useState('#60a5fa');

  // useLayoutEffect: runs synchronously after DOM updates, before browser paint
  // Use for: measuring DOM, synchronizing DOM mutations, preventing visual flicker
  // React 17 vs React 18: same behavior for useLayoutEffect
  useLayoutEffect(() => {
    if (boxRef.current) {
      // Measure DOM immediately after render (no visual flash)
      const rect = boxRef.current.getBoundingClientRect();
      setWidth(Math.round(rect.width));
    }
  }); // No deps = run after every render

  const colors = ['#60a5fa', '#34d399', '#f97316', '#a855f7', '#f43f5e'];

  return (
    <div>
      <div
        ref={boxRef}
        style={{
          background: color,
          borderRadius: 4,
          padding: '10px 16px',
          color: 'white',
          fontSize: 13,
          marginBottom: 8,
          transition: 'background 0.3s',
        }}
      >
        Width measured by useLayoutEffect: <strong>{width}px</strong>
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {colors.map(c => (
          <button
            key={c}
            onClick={() => setColor(c)}
            style={{
              width: 24,
              height: 24,
              background: c,
              border: c === color ? '2px solid var(--text-primary)' : '2px solid transparent',
              borderRadius: '50%',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function WindowSizeDisplay() {
  const { width, height } = useWindowSize();

  return (
    <div style={{
      fontFamily: 'monospace',
      fontSize: 13,
      background: 'var(--bg-secondary)',
      padding: '8px 12px',
      borderRadius: 4,
    }}>
      Window: <strong>{width}</strong> × <strong>{height}</strong>px
      <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-secondary)' }}>
        (resize to update — useWindowSize custom hook)
      </span>
    </div>
  );
}

function EffectsDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 8px' }}>
          <strong>useEffect</strong> with interval + cleanup (critical for React 18 StrictMode double-invoke):
        </p>
        <Timer />
      </div>

      <div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 8px' }}>
          <strong>useLayoutEffect</strong> for synchronous DOM measurement:
        </p>
        <LayoutEffectDemo />
      </div>

      <div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 8px' }}>
          <strong>useEffect</strong> with resize event listener + cleanup (custom hook):
        </p>
        <WindowSizeDisplay />
      </div>
    </div>
  );
}

export default EffectsDemo;
