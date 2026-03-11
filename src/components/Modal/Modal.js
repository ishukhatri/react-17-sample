/**
 * Modal Component using Portals
 *
 * React 17 Feature: ReactDOM.createPortal()
 * - Renders children into a DOM node outside the parent component tree
 * - Events still bubble up through the React tree (not the DOM tree)
 * - Great for modals, tooltips, dropdowns that need to escape CSS overflow
 *
 * React 17 Event Delegation Change:
 * - Events are now attached to the root container, not document
 * - This makes portals work correctly with multiple React roots
 */
import { useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';

function Modal({ isOpen, onClose, title, children }) {
  // useEffect: add/remove keyboard listener
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  // ReactDOM.createPortal: renders into #modal-root, outside #root
  // But React events still bubble through the React component tree!
  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        onClick={e => e.stopPropagation()} // Stop bubbling to overlay
        style={{
          background: 'var(--bg-primary)',
          borderRadius: 8,
          padding: 24,
          maxWidth: 500,
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: 'var(--text-secondary)' }}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root') // Portal target - outside #root!
  );
}

export default Modal;
