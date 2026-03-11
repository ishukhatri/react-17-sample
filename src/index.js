import { createRoot } from "react-dom/client";
/**
 * React 17 Entry Point
 *
 * KEY REACT 17 FEATURE: ReactDOM.render()
 * - React 17 uses the legacy ReactDOM.render() API
 * - React 18 introduces createRoot() as the new root API
 * - ReactDOM.render() runs in "legacy mode" with synchronous rendering
 *
 * React 17 also introduced the new JSX Transform:
 * - No longer need to import React for JSX (auto-import)
 * - JSX is transformed by babel without requiring React in scope
 * - Old: import React from 'react'; (required)
 * - New: No React import needed for JSX (React 17+)
 */
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = createRoot(document.getElementById('root'));

root.render(<React.StrictMode>
  {/*
    React.StrictMode in React 17:
    - Detects unexpected side effects (double-invokes certain functions in dev)
    - Warns about deprecated lifecycle methods
    - Warns about legacy string ref API usage
    - Warns about legacy context API usage
    - Does NOT double-invoke effects (this changes in React 18!)
  */}
  <App />
</React.StrictMode>);

reportWebVitals(console.log);
