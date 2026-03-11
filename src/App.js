/**
 * React 17 Comprehensive Demo App
 *
 * This app demonstrates all major React 17 features for upgrade testing:
 *
 * REACT 17 SPECIFIC:
 * - ReactDOM.render() legacy API (see index.js)
 * - New JSX Transform (no React import needed for JSX)
 * - Event delegation to root container (not document)
 * - No more event pooling (e.persist() not needed)
 * - React.StrictMode behavior (no double-invoke of effects - that's React 18)
 *
 * HOOKS:
 * - useState, useEffect, useCallback, useMemo, useRef
 * - useReducer, useContext, useLayoutEffect
 * - useImperativeHandle, useDebugValue
 * - Custom hooks: useLocalStorage, useDebounce, usePrevious, useWindowSize
 *
 * PATTERNS:
 * - Error Boundaries (class-based)
 * - Context API (ThemeContext, TaskContext)
 * - React.memo + PureComponent
 * - forwardRef + useImperativeHandle
 * - Higher Order Components
 * - Render Props
 * - Portals (ReactDOM.createPortal)
 * - Suspense + React.lazy (code splitting)
 * - Fragments
 */

// React 17 New JSX Transform: no longer need to import React for JSX!
// The old transform required: import React from 'react';
// The new transform (React 17+) handles this automatically.
// We still import specific React APIs we use:
import { useState, Fragment } from 'react';

import { ThemeProvider } from './contexts/ThemeContext';
import { TaskProvider } from './contexts/TaskContext';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import LifecycleDemo from './components/ClassLifecycle/LifecycleDemo';
import TaskList from './components/TaskList/TaskList';
import TaskForm from './components/TaskForm/TaskForm';
import Modal from './components/Modal/Modal';
import ForwardRefDemo from './components/ForwardRefInput/ForwardRefInput';
import { HOCDemo } from './components/HOC/withLogger';
import RenderPropsDemo from './components/RenderProps/RenderProps';
import LazyTab from './components/LazyTab/LazyTab';
import EffectsDemo from './components/EffectsDemo/EffectsDemo';
import EventsDemo from './components/EventsDemo/EventsDemo';
import ThemeToggle, { ThemeConsumerExample } from './components/ThemeToggle/ThemeToggle';
import MemoDemo from './components/MemoDemo/MemoDemo';

import './App.css';

// Section component using Fragment to avoid extra DOM wrapper
function Section({ id, title, subtitle, tags, children }) {
  return (
    // React 17: Fragment shorthand <> </> — no extra DOM element
    <Fragment>
      <div className="card" id={id}>
        <div style={{ marginBottom: 16 }}>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
          <div>
            {tags.map(tag => (
              <span key={tag} className="feature-tag">{tag}</span>
            ))}
          </div>
        </div>
        {children}
      </div>
    </Fragment>
  );
}

// Component that throws an error on demand (for ErrorBoundary testing)
function BuggyComponent({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error('Intentional error for ErrorBoundary demo!');
  }
  return (
    <div style={{ padding: '8px 12px', background: '#dcfce7', borderRadius: 4, fontSize: 13, color: '#14532d' }}>
      Component is healthy. Click the button above to trigger an error.
    </div>
  );
}

function App() {
  const [showModal, setShowModal] = useState(false);
  const [shouldThrow, setShouldThrow] = useState(false);
  const [activeNav, setActiveNav] = useState(null);

  const sections = [
    { id: 'rendering', label: 'Rendering' },
    { id: 'tasks', label: 'Tasks (Context + Reducer)' },
    { id: 'effects', label: 'Effects' },
    { id: 'events', label: 'Events' },
    { id: 'memo', label: 'Memo' },
    { id: 'lifecycle', label: 'Lifecycle' },
    { id: 'forwardref', label: 'forwardRef' },
    { id: 'suspense', label: 'Suspense' },
    { id: 'hoc', label: 'HOC' },
    { id: 'renderprops', label: 'Render Props' },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveNav(id);
  };

  return (
    // ThemeProvider and TaskProvider wrap the app using React 17 Context API
    <ThemeProvider>
      <TaskProvider>
        <div className="App">
          {/* Header */}
          <header style={{
            background: 'var(--bg-primary)',
            borderBottom: '1px solid var(--border)',
            padding: '12px 0',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h1 style={{ margin: 0, fontSize: 18, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  React 17 Features Demo
                  <span className="badge badge-blue">v17.0.2</span>
                </h1>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
                  Comprehensive showcase for React 18 upgrade testing
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <ThemeConsumerExample />
                <ThemeToggle />
              </div>
            </div>
          </header>

          {/* Nav */}
          <div style={{
            background: 'var(--bg-primary)',
            borderBottom: '1px solid var(--border)',
            overflowX: 'auto',
          }}>
            <div className="container" style={{ display: 'flex', gap: 4, padding: '8px 20px' }}>
              {sections.map(s => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  style={{
                    padding: '4px 10px',
                    border: 'none',
                    borderRadius: 4,
                    cursor: 'pointer',
                    fontSize: 12,
                    whiteSpace: 'nowrap',
                    background: activeNav === s.id ? 'var(--accent)' : 'var(--bg-secondary)',
                    color: activeNav === s.id ? 'white' : 'var(--text-secondary)',
                    fontWeight: activeNav === s.id ? 600 : 400,
                    transition: 'background 0.2s',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <main className="container" style={{ padding: '24px 20px' }}>

            {/* 1. Rendering + JSX Transform */}
            <Section
              id="rendering"
              title="1. Rendering & JSX Transform"
              subtitle="ReactDOM.render() (legacy API), new JSX Transform, StrictMode"
              tags={['ReactDOM.render', 'JSX Transform', 'StrictMode', 'Portals']}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ background: 'var(--bg-secondary)', borderRadius: 4, padding: 12 }}>
                  <p style={{ margin: '0 0 6px', fontSize: 13, fontWeight: 600 }}>React 17 Rendering API</p>
                  <code style={{ fontSize: 12, display: 'block', color: 'var(--accent)' }}>
                    ReactDOM.render(&lt;App /&gt;, document.getElementById('root'))
                  </code>
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>
                    React 18 equivalent: <code>createRoot(document.getElementById('root')).render(&lt;App /&gt;)</code>
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Open Portal Modal
                  </button>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)', alignSelf: 'center' }}>
                    Modal renders via ReactDOM.createPortal() into #modal-root
                  </span>
                </div>

                <Modal
                  isOpen={showModal}
                  onClose={() => setShowModal(false)}
                  title="React 17 Portal Modal"
                >
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    This modal is rendered using <strong>ReactDOM.createPortal()</strong> into{' '}
                    <code>#modal-root</code>, which is outside <code>#root</code> in the DOM.
                    However, React events still bubble through the React component tree.
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    React 17 change: events in portals bubble correctly because they're now
                    attached to the root container rather than the document.
                  </p>
                  <button className="btn btn-primary" onClick={() => setShowModal(false)}>Close</button>
                </Modal>
              </div>
            </Section>

            {/* 2. Task Manager - Context + useReducer */}
            <Section
              id="tasks"
              title="2. Task Manager — Context API + useReducer"
              subtitle="Context with separate state/dispatch providers, useReducer, useCallback, useMemo, React.memo, custom hooks"
              tags={['useReducer', 'useContext', 'createContext', 'useCallback', 'useMemo', 'React.memo', 'useLocalStorage']}
            >
              <ErrorBoundary>
                <TaskForm />
                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '16px 0' }} />
                <TaskList />
              </ErrorBoundary>
            </Section>

            {/* 3. Effects */}
            <Section
              id="effects"
              title="3. useEffect + useLayoutEffect"
              subtitle="Effect cleanup patterns, dependency arrays, useLayoutEffect for DOM measurements, custom hooks"
              tags={['useEffect', 'useLayoutEffect', 'cleanup', 'useWindowSize', 'useRef']}
            >
              <EffectsDemo />
            </Section>

            {/* 4. Events */}
            <Section
              id="events"
              title="4. React 17 Event System Changes"
              subtitle="Event delegation to root (not document), removed event pooling, Synthetic Events"
              tags={['Event Delegation', 'SyntheticEvent', 'No Event Pooling', 'stopPropagation']}
            >
              <EventsDemo />
            </Section>

            {/* 5. Memoization */}
            <Section
              id="memo"
              title="5. Memoization — React.memo + useMemo + useCallback"
              subtitle="Prevent unnecessary re-renders, memoize computed values, stable callback references, useDebugValue"
              tags={['React.memo', 'PureComponent', 'useMemo', 'useCallback', 'useDebugValue']}
            >
              <MemoDemo />
            </Section>

            {/* 6. Class Component Lifecycle */}
            <Section
              id="lifecycle"
              title="6. Class Component Lifecycle"
              subtitle="getDerivedStateFromProps, shouldComponentUpdate, getSnapshotBeforeUpdate, PureComponent, Error Boundaries"
              tags={['Class Component', 'Lifecycle', 'PureComponent', 'getDerivedStateFromProps', 'Error Boundary']}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <LifecycleDemo />
                <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />
                <div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
                    <strong>Error Boundary</strong> — catch and recover from rendering errors:
                  </p>
                  <button
                    className="btn btn-danger"
                    onClick={() => setShouldThrow(t => !t)}
                    style={{ marginBottom: 8, fontSize: 13 }}
                  >
                    {shouldThrow ? 'Reset Component' : 'Trigger Error'}
                  </button>
                  <ErrorBoundary key={shouldThrow ? 'error' : 'ok'}>
                    <BuggyComponent shouldThrow={shouldThrow} />
                  </ErrorBoundary>
                </div>
              </div>
            </Section>

            {/* 7. forwardRef + useImperativeHandle */}
            <Section
              id="forwardref"
              title="7. forwardRef + useImperativeHandle"
              subtitle="Forward refs through components, expose imperative API, custom ref object"
              tags={['forwardRef', 'useImperativeHandle', 'useRef', 'createRef']}
            >
              <ForwardRefDemo />
            </Section>

            {/* 8. Suspense + lazy */}
            <Section
              id="suspense"
              title="8. Suspense + React.lazy (Code Splitting)"
              subtitle="Load components on demand, show fallback UI while loading, Error Boundary around Suspense"
              tags={['React.lazy', 'Suspense', 'Code Splitting', 'Dynamic Import']}
            >
              <LazyTab />
            </Section>

            {/* 9. HOC */}
            <Section
              id="hoc"
              title="9. Higher Order Components (HOC)"
              subtitle="withLogger, withErrorBoundary, withTheme — HOC composition and forwardRef"
              tags={['HOC', 'withLogger', 'withTheme', 'Context.Consumer', 'forwardRef']}
            >
              <HOCDemo />
            </Section>

            {/* 10. Render Props */}
            <Section
              id="renderprops"
              title="10. Render Props Pattern"
              subtitle="Children-as-function, render prop, DataFetcher with async state"
              tags={['Render Props', 'Children as Function', 'Composition']}
            >
              <RenderPropsDemo />
            </Section>

          </main>

          {/* Footer */}
          <footer style={{
            borderTop: '1px solid var(--border)',
            padding: '16px 0',
            marginTop: 24,
            background: 'var(--bg-primary)',
          }}>
            <div className="container" style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-secondary)' }}>
              React 17.0.2 — Built for React 18 upgrade testing |{' '}
              <a href="https://react.dev/blog/2022/03/29/react-v18" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                React 18 Migration Guide
              </a>
            </div>
          </footer>
        </div>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
