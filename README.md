# React 17 Features Demo

A comprehensive showcase of React 17 features, patterns, and APIs — built as a baseline for testing the **React 17 → React 18 upgrade path**.

## React 17 Features Covered

### Core API Changes (React 17)
| Feature | Location | React 18 Change |
|---------|----------|-----------------|
| `ReactDOM.render()` | `src/index.js` | Replaced by `createRoot()` |
| New JSX Transform | All components | Same (auto-import) |
| Event delegation to `#root` | `EventsDemo` | Same |
| No event pooling | `TaskForm`, `EventsDemo` | Same |
| `StrictMode` (no effect double-invoke) | `src/index.js` | Effects run twice in dev |

### Hooks
| Hook | Location |
|------|----------|
| `useState` | `TaskForm`, `MemoDemo`, everywhere |
| `useEffect` | `EffectsDemo`, `TaskForm`, `useWindowSize` |
| `useCallback` | `TaskList`, `MemoDemo`, `TaskContext` |
| `useMemo` | `TaskList`, `MemoDemo`, `HeavyTable` |
| `useRef` | `LifecycleDemo`, `TaskForm`, `EffectsDemo` |
| `useReducer` | `TaskContext` |
| `useContext` | `TaskList`, `ThemeToggle`, all context consumers |
| `useLayoutEffect` | `EffectsDemo` |
| `useImperativeHandle` | `ForwardRefInput` |
| `useDebugValue` | `MemoDemo` (inside `useCounter`) |

### Custom Hooks
| Hook | File | Description |
|------|------|-------------|
| `useLocalStorage` | `src/hooks/useLocalStorage.js` | Persist state to localStorage |
| `useDebounce` | `src/hooks/useDebounce.js` | Debounce values (manual, vs React 18's `useDeferredValue`) |
| `usePrevious` | `src/hooks/usePrevious.js` | Track previous render value |
| `useWindowSize` | `src/hooks/useWindowSize.js` | Reactive window dimensions |

### Patterns & APIs
| Pattern | Location |
|---------|----------|
| Error Boundaries (class) | `ErrorBoundary/ErrorBoundary.js` |
| Class lifecycle methods | `ClassLifecycle/LifecycleDemo.js` |
| `PureComponent` | `ClassLifecycle/LifecycleDemo.js` |
| `forwardRef` | `ForwardRefInput/ForwardRefInput.js` |
| HOC (`withLogger`, `withTheme`, `withErrorBoundary`) | `HOC/withLogger.js` |
| Render Props + children-as-function | `RenderProps/RenderProps.js` |
| `React.lazy` + `Suspense` | `LazyTab/LazyTab.js` |
| `ReactDOM.createPortal` | `Modal/Modal.js` |
| Context API (`createContext`, `Provider`, `Consumer`) | `contexts/` |
| `React.memo` + custom comparator | `MemoDemo/MemoDemo.js` |
| Fragments (`<>`) | `App.js` |

## React 17 → 18 Upgrade Notes

### Breaking Changes to Test
1. **`ReactDOM.render()`** → replace with `createRoot().render()`
2. **StrictMode double effects** — effects now run twice in dev; missing cleanups will surface
3. **Automatic batching** — `setState` calls in timeouts/promises are now batched
4. **`onScroll` bubbling** — check any scroll event handlers

### Migration Checklist
- [ ] Replace `ReactDOM.render()` in `src/index.js`
- [ ] Verify all `useEffect` cleanups work with double-invoke (StrictMode)
- [ ] Test `Suspense` boundaries — React 18 expands support to data fetching
- [ ] Check for deprecated class lifecycle methods (`UNSAFE_*`)
- [ ] Test event handlers for automatic batching behavior changes

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── index.js                    # ReactDOM.render() entry point
├── App.js                      # Main app + all sections
├── contexts/
│   ├── ThemeContext.js         # Theme context + useTheme hook
│   └── TaskContext.js          # Task state + useReducer + actions
├── hooks/
│   ├── useLocalStorage.js
│   ├── useDebounce.js
│   ├── usePrevious.js
│   └── useWindowSize.js
└── components/
    ├── ErrorBoundary/          # Class-based error boundary
    ├── ClassLifecycle/         # All lifecycle methods + PureComponent
    ├── TaskList/               # useMemo + useCallback + React.memo
    ├── TaskForm/               # useState + useRef + controlled inputs
    ├── Modal/                  # ReactDOM.createPortal
    ├── ForwardRefInput/        # forwardRef + useImperativeHandle
    ├── HOC/                    # withLogger, withTheme, withErrorBoundary
    ├── RenderProps/            # Render props + children-as-function
    ├── LazyTab/                # React.lazy + Suspense
    ├── EffectsDemo/            # useEffect + useLayoutEffect
    ├── EventsDemo/             # React 17 event system changes
    ├── ThemeToggle/            # useContext + Context.Consumer
    └── MemoDemo/               # React.memo + useMemo + useCallback
```
