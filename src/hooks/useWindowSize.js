/**
 * Custom Hook: useWindowSize
 *
 * React 17 Features:
 * - useState for reactive values
 * - useEffect with event listener registration and cleanup
 * - Demonstrates effect cleanup pattern important for React 17 → 18 migration
 */
import { useState, useEffect } from 'react';

export function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);

    // Cleanup: remove event listener on unmount or re-run
    // React 17: StrictMode does NOT double-invoke effects
    // React 18: StrictMode WILL double-invoke effects (mount → unmount → mount)
    // This cleanup is critical for React 18 compatibility!
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Empty array = only run on mount/unmount

  return size;
}
