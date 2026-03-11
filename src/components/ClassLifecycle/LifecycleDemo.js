/**
 * Class Component Lifecycle Demo
 *
 * React 17 Features: Full Class Component Lifecycle
 * - constructor
 * - static getDerivedStateFromProps (replacement for componentWillReceiveProps)
 * - render
 * - componentDidMount
 * - shouldComponentUpdate
 * - getSnapshotBeforeUpdate
 * - componentDidUpdate
 * - componentWillUnmount
 * - PureComponent for shallow comparison optimization
 *
 * React 17 DEPRECATED (not removed, but show the warning):
 * - componentWillMount → UNSAFE_componentWillMount
 * - componentWillReceiveProps → UNSAFE_componentWillReceiveProps
 * - componentWillUpdate → UNSAFE_componentWillUpdate
 */
import { Component, PureComponent } from 'react';

// PureComponent: implements shouldComponentUpdate with shallow prop/state comparison
class CounterDisplay extends PureComponent {
  render() {
    const { count, label } = this.props;
    console.log(`[PureComponent] CounterDisplay render - only re-renders if props change shallowly`);
    return (
      <div style={{ padding: '8px', background: 'var(--bg-secondary)', borderRadius: 4, marginTop: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}: </span>
        <strong style={{ fontSize: 18 }}>{count}</strong>
      </div>
    );
  }
}

class LifecycleDemo extends Component {
  constructor(props) {
    super(props);
    // constructor: initialize state, bind methods
    this.state = {
      count: 0,
      lastUpdated: null,
      scrollPosition: 0,
      logs: ['[constructor] Component initialized'],
    };
    this.listRef = null;
    console.log('[constructor] LifecycleDemo initialized');
  }

  // Runs before every render (mount + update)
  // Return an object to update state, or null to update nothing
  static getDerivedStateFromProps(props, state) {
    // This is a static method - no access to 'this'
    if (props.initialCount !== undefined && state.count === 0 && props.initialCount > 0) {
      return { count: props.initialCount };
    }
    return null; // No state update
  }

  componentDidMount() {
    // Best place for: data fetching, subscriptions, DOM measurements
    this.addLog('[componentDidMount] Component mounted - safe to access DOM');
  }

  shouldComponentUpdate(nextProps, nextState) {
    // Return false to skip re-render
    // PureComponent does this automatically with shallow comparison
    const shouldUpdate = nextState.count !== this.state.count ||
                         nextState.logs.length !== this.state.logs.length;
    console.log(`[shouldComponentUpdate] Should update: ${shouldUpdate}`);
    return shouldUpdate;
  }

  // Called right before the DOM is updated
  // Return value is passed as 3rd arg to componentDidUpdate
  getSnapshotBeforeUpdate(prevProps, prevState) {
    if (this.listRef) {
      // Capture scroll position before update
      return { scrollTop: this.listRef.scrollTop };
    }
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    // snapshot comes from getSnapshotBeforeUpdate
    if (prevState.count !== this.state.count) {
      this.addLog(`[componentDidUpdate] Count changed: ${prevState.count} → ${this.state.count}`);
      if (snapshot) {
        console.log('[componentDidUpdate] Previous scroll position:', snapshot.scrollTop);
      }
    }
  }

  componentWillUnmount() {
    // Clean up subscriptions, timers, event listeners
    this.addLog('[componentWillUnmount] Cleanup before unmount');
    console.log('[componentWillUnmount] Cleanup');
  }

  addLog = (message) => {
    this.setState(prev => ({
      logs: [...prev.logs.slice(-8), message], // keep last 9 logs
      lastUpdated: new Date().toLocaleTimeString(),
    }));
  };

  increment = () => {
    // setState with updater function - safe for batched updates
    this.setState(prevState => ({ count: prevState.count + 1 }));
  };

  decrement = () => {
    this.setState(prevState => ({ count: Math.max(0, prevState.count - 1) }));
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { count, logs, lastUpdated } = this.state;
    return (
      <div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
          <button className="btn btn-secondary" onClick={this.decrement}>−</button>
          <CounterDisplay count={count} label="Count (PureComponent)" />
          <button className="btn btn-primary" onClick={this.increment}>+</button>
          <button className="btn btn-secondary" onClick={this.reset}>Reset</button>
        </div>
        {lastUpdated && (
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Last updated: {lastUpdated}</p>
        )}
        <div
          ref={el => this.listRef = el}
          style={{
            background: '#1a1a2e',
            color: '#4ade80',
            fontFamily: 'monospace',
            fontSize: 11,
            padding: 12,
            borderRadius: 4,
            maxHeight: 180,
            overflowY: 'auto',
          }}
        >
          {logs.map((log, i) => (
            <div key={i} style={{ marginBottom: 2 }}>{log}</div>
          ))}
        </div>
      </div>
    );
  }
}

export default LifecycleDemo;
