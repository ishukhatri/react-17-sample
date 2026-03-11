/**
 * Task Form Component
 *
 * React 17 Features:
 * - useState for controlled form inputs
 * - useRef for uncontrolled input (direct DOM access)
 * - useEffect for side effects (form validation)
 * - Controlled vs Uncontrolled inputs demonstration
 * - Synthetic Events (React 17 removed event pooling!)
 */
import { useState, useRef, useEffect, useCallback } from 'react';
import { useTaskActions } from '../../contexts/TaskContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';

function TaskForm() {
  const { addTask } = useTaskActions();

  // Controlled inputs: React manages the value
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  // Persist last used category with custom hook
  const [lastCategory, setLastCategory] = useLocalStorage('lastCategory', 'General');

  // useRef: access DOM directly (uncontrolled pattern for focus management)
  const titleInputRef = useRef(null);
  const formRef = useRef(null);

  // useEffect: side effect - focus input on mount
  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []); // empty deps = run once on mount

  // useEffect: validate title as user types
  useEffect(() => {
    if (title.length > 0 && title.trim().length < 3) {
      setError('Title must be at least 3 characters');
    } else {
      setError('');
    }
  }, [title]); // re-run when title changes

  // Populate category from localStorage on first render
  useEffect(() => {
    if (!category && lastCategory) {
      setCategory(lastCategory);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = useCallback((e) => {
    // React 17: Synthetic Events
    // IMPORTANT: React 17 removed event pooling!
    // In React 16 and earlier: e.persist() was needed for async access
    // In React 17+: events are NOT pooled, so you can access them asynchronously
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle || trimmedTitle.length < 3) {
      setError('Title must be at least 3 characters');
      titleInputRef.current?.focus(); // Optional chaining with ref
      return;
    }

    const finalCategory = category.trim() || 'General';

    addTask(trimmedTitle, priority, finalCategory);
    setLastCategory(finalCategory);

    // Reset form
    setTitle('');
    setCategory(finalCategory); // keep last used category
    setPriority('medium');
    setError('');

    // Focus back to input using ref (imperative DOM access)
    titleInputRef.current?.focus();
  }, [title, priority, category, addTask, setLastCategory]);

  // Demonstrate event handler - React 17: no event pooling
  const handleTitleChange = (e) => {
    // In React 17, this async access works WITHOUT e.persist()
    // In React 16, this would throw "Synthetic event is reused" error
    const value = e.target.value; // safe to access async in React 17
    setTitle(value);
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <input
            ref={titleInputRef}
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={handleTitleChange}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: `1px solid ${error ? '#e53e3e' : 'var(--border)'}`,
              borderRadius: 4,
              fontSize: 14,
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
            }}
          />
          {error && (
            <p style={{ color: '#e53e3e', fontSize: 12, marginTop: 4, marginBottom: 0 }}>
              {error}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Category (e.g. Testing, Refactor)"
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{
              flex: 1,
              minWidth: 150,
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: 4,
              fontSize: 13,
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
            }}
          />

          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: 4,
              fontSize: 13,
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!!error || !title.trim()}
          >
            Add Task
          </button>
        </div>
      </div>

      <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8, marginBottom: 0 }}>
        Last category: <strong>{lastCategory}</strong> (persisted via localStorage custom hook)
      </p>
    </form>
  );
}

export default TaskForm;
