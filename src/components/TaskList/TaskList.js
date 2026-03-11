/**
 * Task List Component
 *
 * React 17 Features:
 * - useMemo: memoize expensive computations (filtered/sorted list)
 * - useCallback: memoize event handlers passed as props
 * - useContext: consume TaskContext and TaskDispatchContext
 * - React.memo: prevent re-renders of TaskItem when unrelated tasks change
 * - Fragments: <> </> to avoid extra DOM nodes
 * - Keys: proper key usage in lists
 */
import { useState, useMemo, useCallback, memo } from 'react';
import { useTasks, useTaskActions } from '../../contexts/TaskContext';
import { useDebounce } from '../../hooks/useDebounce';
import { usePrevious } from '../../hooks/usePrevious';

// React.memo: only re-renders if props change (shallow comparison)
// Important for list performance - TaskItem won't re-render when other tasks change
const TaskItem = memo(function TaskItem({ task, onToggle, onDelete, onPriorityChange }) {
  const priorityColors = { high: '#fee2e2', medium: '#fef9c3', low: '#dcfce7' };
  const priorityTextColors = { high: '#991b1b', medium: '#92400e', low: '#14532d' };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px',
        marginBottom: 6,
        background: 'var(--bg-primary)',
        border: '1px solid var(--border)',
        borderRadius: 6,
        opacity: task.completed ? 0.6 : 1,
        transition: 'opacity 0.2s',
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        style={{ width: 16, height: 16, cursor: 'pointer' }}
      />
      <div style={{ flex: 1 }}>
        <span
          style={{
            textDecoration: task.completed ? 'line-through' : 'none',
            fontSize: 14,
            color: 'var(--text-primary)',
          }}
        >
          {task.title}
        </span>
        <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-secondary)' }}>
          {task.category}
        </span>
      </div>
      <select
        value={task.priority}
        onChange={(e) => onPriorityChange(task.id, e.target.value)}
        style={{
          fontSize: 11,
          padding: '2px 4px',
          borderRadius: 4,
          border: 'none',
          background: priorityColors[task.priority],
          color: priorityTextColors[task.priority],
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button
        onClick={() => onDelete(task.id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#e53e3e' }}
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  );
});

function TaskList() {
  const tasks = useTasks();
  const { toggleTask, deleteTask, updatePriority, clearCompleted } = useTaskActions();

  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'priority' | 'name'

  // useDebounce: debounce search input (custom hook using useState + useEffect)
  const debouncedSearch = useDebounce(search, 300);

  // usePrevious: track previous task count
  const previousCount = usePrevious(tasks.length);

  // useMemo: only recomputes when tasks, filter, debouncedSearch, or sortBy changes
  const filteredTasks = useMemo(() => {
    console.log('[useMemo] Recomputing filtered tasks');
    let result = tasks;

    // Apply filter
    if (filter === 'active') result = result.filter(t => !t.completed);
    if (filter === 'completed') result = result.filter(t => t.completed);

    // Apply search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }

    // Apply sort
    if (sortBy === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      result = [...result].sort((a, b) => order[a.priority] - order[b.priority]);
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [tasks, filter, debouncedSearch, sortBy]);

  // useMemo: compute stats (avoids recomputing on every render)
  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length,
  }), [tasks]);

  // useCallback: stable references for TaskItem props - prevents unnecessary re-renders
  const handleToggle = useCallback((id) => {
    toggleTask(id);
  }, [toggleTask]);

  const handleDelete = useCallback((id) => {
    deleteTask(id);
  }, [deleteTask]);

  const handlePriorityChange = useCallback((id, priority) => {
    updatePriority(id, priority);
  }, [updatePriority]);

  return (
    <>
      {/* Stats bar */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
        <span className="badge badge-blue">{stats.total} total</span>
        <span className="badge badge-green">{stats.completed} done</span>
        <span className="badge badge-yellow">{stats.active} remaining</span>
        {previousCount !== undefined && previousCount !== tasks.length && (
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            (was {previousCount})
          </span>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex: 1,
            minWidth: 150,
            padding: '6px 10px',
            border: '1px solid var(--border)',
            borderRadius: 4,
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            fontSize: 13,
          }}
        />
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', fontSize: 13 }}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', fontSize: 13 }}
        >
          <option value="default">Default order</option>
          <option value="priority">By priority</option>
          <option value="name">By name</option>
        </select>
        {stats.completed > 0 && (
          <button className="btn btn-secondary" onClick={clearCompleted} style={{ fontSize: 12 }}>
            Clear completed
          </button>
        )}
      </div>

      {/* Task list */}
      {filteredTasks.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: 20 }}>
          No tasks found
        </p>
      ) : (
        filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onPriorityChange={handlePriorityChange}
          />
        ))
      )}
    </>
  );
}

export default TaskList;
