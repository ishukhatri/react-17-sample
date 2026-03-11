/**
 * Suspense + React.lazy Demo
 *
 * React 17 Features:
 * - React.lazy: dynamic import for code splitting
 * - Suspense: show fallback while lazy component loads
 * - Error boundaries around Suspense for error handling
 *
 * React 17 vs React 18 Suspense:
 * - React 17: Suspense only works with React.lazy (code splitting)
 * - React 18: Suspense works with data fetching (full Concurrent Mode)
 * - React 17 does NOT support Suspense for data fetching without experimental APIs
 */
import { Suspense, lazy, useState, memo } from 'react';
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary';

// React.lazy: takes a function that returns a dynamic import()
// The component is loaded only when first rendered
const HeavyChart = lazy(() =>
  // Simulate network delay for demo purposes
  new Promise(resolve =>
    setTimeout(
      () => resolve(import('./HeavyChart')),
      1000
    )
  )
);

const HeavyTable = lazy(() =>
  new Promise(resolve =>
    setTimeout(
      () => resolve(import('./HeavyTable')),
      600
    )
  )
);

// Fallback UI shown by Suspense while lazy components load
function LoadingSpinner({ label = 'Loading component...' }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: 20,
      color: 'var(--text-secondary)',
      fontSize: 13,
    }}>
      <div style={{
        width: 20,
        height: 20,
        border: '2px solid var(--border)',
        borderTopColor: 'var(--accent)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      {label}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

const TABS = [
  { id: 'chart', label: 'Chart (lazy)', component: HeavyChart },
  { id: 'table', label: 'Table (lazy)', component: HeavyTable },
];

const LazyTab = memo(function LazyTab() {
  const [activeTab, setActiveTab] = useState(null);
  const [loadedTabs, setLoadedTabs] = useState(new Set());

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setLoadedTabs(prev => new Set([...prev, tabId]));
  };

  const ActiveComponent = TABS.find(t => t.id === activeTab)?.component;

  return (
    <div>
      <div style={{ display: 'flex', gap: 4, marginBottom: 16, flexWrap: 'wrap' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleTabClick(tab.id)}
            style={{ fontSize: 13 }}
          >
            {tab.label}
            {loadedTabs.has(tab.id) && <span style={{ marginLeft: 6, fontSize: 11 }}>✓</span>}
          </button>
        ))}
        {activeTab && (
          <button
            className="btn btn-secondary"
            onClick={() => setActiveTab(null)}
            style={{ fontSize: 13 }}
          >
            Close
          </button>
        )}
      </div>

      {!activeTab && (
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
          Click a tab to lazy-load its component. The first load has a simulated delay.
          Subsequent renders use the cached module.
        </p>
      )}

      {ActiveComponent && (
        // ErrorBoundary wraps Suspense to catch load failures
        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner label={`Loading ${activeTab}...`} />}>
            <ActiveComponent />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
});

export default LazyTab;
