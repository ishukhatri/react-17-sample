/**
 * Theme Toggle Component
 *
 * React 17 Features:
 * - useContext: consume context with hooks
 * - Context.Consumer: class component / non-hook alternative (also shown)
 */
import { useContext } from 'react';
import { ThemeContext, useTheme } from '../../contexts/ThemeContext';

// Modern approach: useContext hook
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-secondary"
      style={{ fontSize: 13 }}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

// Alternative: Context.Consumer (render prop style, works in class components)
export function ThemeConsumerExample() {
  return (
    <ThemeContext.Consumer>
      {({ theme }) => (
        <span style={{
          padding: '3px 8px',
          background: 'var(--bg-secondary)',
          borderRadius: 4,
          fontSize: 12,
          color: 'var(--text-secondary)',
          border: '1px solid var(--border)',
        }}>
          Current theme: <strong>{theme}</strong>
        </span>
      )}
    </ThemeContext.Consumer>
  );
}

export default ThemeToggle;
