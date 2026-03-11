/**
 * Events Demo
 *
 * React 17 KEY CHANGES:
 * 1. Event Delegation: events now attach to root container (#root) instead of document
 *    - Enables better interoperability with non-React code
 *    - Multiple React roots don't interfere with each other
 *    - Native event.stopPropagation() on document won't stop React events
 *
 * 2. No More Event Pooling:
 *    - React 16: SyntheticEvents were pooled and reused (e.persist() needed for async)
 *    - React 17: Event pooling REMOVED - safe to access events asynchronously
 *
 * 3. onScroll no longer bubbles (matches browser behavior)
 *
 * 4. Align with browser behavior for onFocus/onBlur
 */
import { useState, useRef, useCallback } from 'react';

function EventDelegationDemo() {
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((message) => {
    setLogs(prev => [message, ...prev.slice(0, 7)]);
  }, []);

  // React 17: events bubble through React tree, not DOM tree
  const handleRootClick = useCallback((e) => {
    addLog(`React root div clicked (bubbled from: ${e.target.tagName})`);
  }, [addLog]);

  const handleButtonClick = useCallback((e) => {
    addLog(`Button clicked — event delegated to #root container`);
    // React 17: e.stopPropagation() stops propagation within React tree
    // Won't stop at document level since events are on #root now
  }, [addLog]);

  const handleStopProp = useCallback((e) => {
    e.stopPropagation();
    addLog(`Inner button: stopPropagation() called — parent onClick won't fire`);
  }, [addLog]);

  return (
    <div>
      <div
        onClick={handleRootClick}
        style={{
          border: '2px solid var(--accent)',
          borderRadius: 6,
          padding: 12,
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 12, color: 'var(--accent)', display: 'block', marginBottom: 8 }}>
          Outer div (has onClick)
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" onClick={handleButtonClick} style={{ fontSize: 12 }}>
            Click me (bubbles up)
          </button>
          <button className="btn btn-secondary" onClick={handleStopProp} style={{ fontSize: 12 }}>
            Stop propagation
          </button>
        </div>
      </div>

      <div style={{
        fontFamily: 'monospace',
        fontSize: 11,
        background: '#1a1a2e',
        color: '#4ade80',
        padding: 10,
        borderRadius: 4,
        minHeight: 80,
      }}>
        {logs.length === 0 ? (
          <span style={{ color: '#666' }}>Click buttons above to see event logs...</span>
        ) : (
          logs.map((log, i) => <div key={i}>{log}</div>)
        )}
      </div>
    </div>
  );
}

function EventPoolingDemo() {
  const [asyncValue, setAsyncValue] = useState('');
  const [log, setLog] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;

    // React 17: Safe to access e.target.value asynchronously WITHOUT e.persist()
    // React 16 would require e.persist() before this setTimeout
    setTimeout(() => {
      // This works in React 17! Would fail in React 16 without e.persist()
      setAsyncValue(value);
      setLog(`Async access works: "${value}" — no e.persist() needed in React 17!`);
    }, 100);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Type something..."
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '8px 10px',
          border: '1px solid var(--border)',
          borderRadius: 4,
          fontSize: 13,
          background: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          marginBottom: 8,
        }}
      />
      {log && (
        <p style={{ fontSize: 12, color: 'var(--success, #38a169)', fontFamily: 'monospace', margin: 0 }}>
          ✓ {log}
        </p>
      )}
    </div>
  );
}

function SyntheticEventInspector() {
  const [eventInfo, setEventInfo] = useState(null);

  const handleClick = (e) => {
    // Capture event properties
    setEventInfo({
      type: e.type,
      target: e.target.tagName,
      currentTarget: e.currentTarget.tagName,
      nativeEvent: e.nativeEvent.constructor.name,
      isTrusted: e.nativeEvent.isTrusted,
      bubbles: e.bubbles,
      timeStamp: Math.round(e.timeStamp),
    });
  };

  return (
    <div>
      <button className="btn btn-secondary" onClick={handleClick} style={{ fontSize: 13 }}>
        Inspect Synthetic Event
      </button>
      {eventInfo && (
        <div style={{
          marginTop: 8,
          background: 'var(--bg-secondary)',
          borderRadius: 4,
          padding: 10,
          fontSize: 12,
          fontFamily: 'monospace',
        }}>
          {Object.entries(eventInfo).map(([k, v]) => (
            <div key={k}>
              <span style={{ color: 'var(--text-secondary)' }}>{k}: </span>
              <strong>{String(v)}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EventsDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 8px' }}>
          <strong>Event Delegation</strong> — React 17 attaches events to <code>#root</code>, not <code>document</code>:
        </p>
        <EventDelegationDemo />
      </div>

      <div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 8px' }}>
          <strong>No Event Pooling</strong> — React 17 removed event pooling (<code>e.persist()</code> no longer needed):
        </p>
        <EventPoolingDemo />
      </div>

      <div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 8px' }}>
          <strong>Synthetic Event Inspector</strong> — explore the SyntheticEvent object:
        </p>
        <SyntheticEventInspector />
      </div>
    </div>
  );
}

export default EventsDemo;
