/**
 * Error Boundary Component
 *
 * React 17 Feature: Error Boundaries
 * - MUST be a class component (no hook equivalent in React 17 or 18)
 * - Catches JavaScript errors in the component tree
 * - getDerivedStateFromError: update state to show fallback UI
 * - componentDidCatch: log the error
 *
 * React 17 vs React 18: Error boundaries work the same way in both versions
 * The underlying class component API is unchanged.
 */
import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  // React 17: static lifecycle - update state to render fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // React 17: instance lifecycle - log error details
  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    // In production, you'd send this to an error reporting service
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.handleReset);
      }

      return (
        <div className="card" style={{ borderLeft: '4px solid #e53e3e' }}>
          <h3 style={{ color: '#e53e3e' }}>Something went wrong</h3>
          <p style={{ color: '#666', fontSize: 14 }}>
            {this.state.error?.message || 'An unexpected error occurred'}
          </p>
          {this.state.errorInfo && (
            <details style={{ marginTop: 8 }}>
              <summary style={{ cursor: 'pointer', fontSize: 13, color: '#888' }}>
                Component Stack
              </summary>
              <pre style={{ fontSize: 11, overflow: 'auto', background: '#f5f5f5', padding: 8, borderRadius: 4, marginTop: 8 }}>
                {this.state.errorInfo.componentStack}
              </pre>
            </details>
          )}
          <button className="btn btn-primary" onClick={this.handleReset} style={{ marginTop: 12 }}>
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
