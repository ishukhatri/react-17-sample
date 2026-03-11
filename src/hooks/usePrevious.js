/**
 * Custom Hook: usePrevious
 *
 * React 17 Features:
 * - useRef to persist values across renders without causing re-renders
 * - useEffect with dependency array
 * - Ref as a mutable container (not just DOM refs)
 */
import { useRef, useEffect } from 'react';

export function usePrevious(value) {
  // useRef holds the previous value - updating ref doesn't trigger re-render
  const ref = useRef(undefined);

  // After every render with a new value, update the ref
  useEffect(() => {
    ref.current = value;
  }); // No dependency array = runs after every render

  // Return the ref value from BEFORE this render
  return ref.current;
}
