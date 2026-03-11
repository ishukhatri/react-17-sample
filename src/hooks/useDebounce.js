/**
 * Custom Hook: useDebounce
 *
 * React 17 Features:
 * - Custom hooks composing built-in hooks
 * - useState + useEffect working together
 * - Cleanup function in useEffect
 *
 * NOTE: React 18 introduces useDeferredValue which handles similar
 * scenarios with concurrent rendering. In React 17, manual debouncing
 * is the standard approach.
 */
import { useState, useEffect } from 'react';

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set debouncedValue after delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: clear timeout if value changes before delay completes
    // This is the React 17 pattern for debouncing
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
