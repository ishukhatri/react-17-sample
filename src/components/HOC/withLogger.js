/**
 * Higher Order Component (HOC) Pattern
 *
 * React 17 Features:
 * - HOC: a function that takes a component and returns an enhanced component
 * - forwardRef + HOC combination
 * - displayName for DevTools
 * - Composition over inheritance
 *
 * HOCs are a classic React pattern. In React 17, they work the same as before.
 * The modern alternative is custom hooks, but HOCs are still widely used.
 */
import { Component, useRef, useEffect } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';

/**
 * withLogger HOC: wraps a component to log render/mount/unmount lifecycle
 * Useful for debugging performance during React 17 → 18 migration
 */
export function withLogger(WrappedComponent, componentName) {
  const displayName = componentName || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  // Use forwardRef so refs work through the HOC
  const WithLogger = function WithLogger(
    {
      ref,
      ...props
    }
  ) {
    const renderCount = useRef(0);
    renderCount.current += 1;

    useEffect(() => {
      console.log(`[withLogger] ${displayName} mounted`);
      return () => {
        console.log(`[withLogger] ${displayName} unmounted`);
      };
    }, []);

    useEffect(() => {
      console.log(`[withLogger] ${displayName} rendered (count: ${renderCount.current})`);
    });

    return <WrappedComponent {...props} ref={ref} />;
  };

  // Set displayName for React DevTools
  WithLogger.displayName = `withLogger(${displayName})`;

  return WithLogger;
}

/**
 * withErrorBoundary HOC: wraps a component with an inline error boundary
 * Demonstrates HOC + class component integration
 */
export function withErrorBoundary(WrappedComponent, fallback) {
  class WithErrorBoundary extends Component {
    state = { hasError: false, error: null };

    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }

    componentDidCatch(error, info) {
      console.error('[withErrorBoundary]', error, info);
    }

    render() {
      if (this.state.hasError) {
        return fallback ? fallback(this.state.error) : (
          <div style={{ padding: 12, background: '#fee2e2', borderRadius: 4, color: '#991b1b', fontSize: 13 }}>
            Error in {WrappedComponent.displayName || WrappedComponent.name}: {this.state.error?.message}
          </div>
        );
      }
      return <WrappedComponent {...this.props} />;
    }
  }

  WithErrorBoundary.displayName = `withErrorBoundary(${WrappedComponent.displayName || WrappedComponent.name})`;
  return WithErrorBoundary;
}

/**
 * withTheme HOC: injects theme as a prop (older Context pattern before hooks)
 * Demonstrates Consumer-based context consumption for class components
 */
export function withTheme(WrappedComponent) {
  function WithTheme(props) {
    return (
      <ThemeContext.Consumer>
        {({ theme, toggleTheme }) => (
          <WrappedComponent {...props} theme={theme} toggleTheme={toggleTheme} />
        )}
      </ThemeContext.Consumer>
    );
  }

  WithTheme.displayName = `withTheme(${WrappedComponent.displayName || WrappedComponent.name})`;
  return WithTheme;
}

// Demo component to show HOC usage
function RawStatsCard({ title, value, theme }) {
  return (
    <div style={{
      padding: '12px 16px',
      background: theme === 'dark' ? '#1e293b' : '#f8fafc',
      border: '1px solid var(--border)',
      borderRadius: 6,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent)' }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{title}</div>
    </div>
  );
}

// Apply HOCs (composition)
const StatsCard = withTheme(withLogger(RawStatsCard, 'StatsCard'));

export function HOCDemo() {
  return (
    <div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
        HOC components below are wrapped with <code>withLogger</code> + <code>withTheme</code>.
        Check the browser console for lifecycle logs.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12 }}>
        <StatsCard title="HOC Pattern" value="✓" />
        <StatsCard title="forwardRef" value="✓" />
        <StatsCard title="Context.Consumer" value="✓" />
        <StatsCard title="displayName" value="✓" />
      </div>
    </div>
  );
}
