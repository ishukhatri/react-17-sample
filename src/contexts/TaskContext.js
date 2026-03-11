/**
 * Task Context with useReducer
 *
 * React 17 Features:
 * - useReducer for complex state management
 * - createContext + useContext for state sharing
 * - Custom hooks for context consumption
 */
import { createContext, useContext, useReducer, useCallback } from 'react';

const TaskContext = createContext(null);
const TaskDispatchContext = createContext(null);

// Separate action type constants (pattern for reducer maintainability)
export const TASK_ACTIONS = {
  ADD: 'ADD_TASK',
  TOGGLE: 'TOGGLE_TASK',
  DELETE: 'DELETE_TASK',
  UPDATE_PRIORITY: 'UPDATE_PRIORITY',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
};

const initialTasks = [
  { id: 1, title: 'Review React 17 changelog', completed: false, priority: 'high', category: 'Learning' },
  { id: 2, title: 'Set up upgrade testing environment', completed: false, priority: 'high', category: 'Dev Ops' },
  { id: 3, title: 'Audit legacy ReactDOM.render() usage', completed: true, priority: 'medium', category: 'Refactor' },
  { id: 4, title: 'Check event delegation changes', completed: false, priority: 'medium', category: 'Testing' },
  { id: 5, title: 'Test Suspense boundaries', completed: false, priority: 'low', category: 'Testing' },
];

// Pure reducer function - no side effects
function taskReducer(state, action) {
  switch (action.type) {
    case TASK_ACTIONS.ADD:
      return [
        ...state,
        {
          id: Date.now(),
          title: action.payload.title,
          completed: false,
          priority: action.payload.priority || 'medium',
          category: action.payload.category || 'General',
        },
      ];
    case TASK_ACTIONS.TOGGLE:
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task
      );
    case TASK_ACTIONS.DELETE:
      return state.filter(task => task.id !== action.payload.id);
    case TASK_ACTIONS.UPDATE_PRIORITY:
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, priority: action.payload.priority }
          : task
      );
    case TASK_ACTIONS.CLEAR_COMPLETED:
      return state.filter(task => !task.completed);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export function TaskProvider({ children }) {
  // useReducer: preferred for complex state with multiple sub-values
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  return (
    <TaskContext.Provider value={tasks}>
      <TaskDispatchContext.Provider value={dispatch}>
        {children}
      </TaskDispatchContext.Provider>
    </TaskContext.Provider>
  );
}

// Separate state and dispatch contexts = consumers only re-render when their slice changes
export function useTasks() {
  const context = useContext(TaskContext);
  if (context === null) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
}

export function useTaskDispatch() {
  const context = useContext(TaskDispatchContext);
  if (context === null) {
    throw new Error('useTaskDispatch must be used within TaskProvider');
  }
  return context;
}

// Higher-level hook combining state + memoized actions
export function useTaskActions() {
  const dispatch = useTaskDispatch();

  const addTask = useCallback((title, priority, category) => {
    dispatch({ type: TASK_ACTIONS.ADD, payload: { title, priority, category } });
  }, [dispatch]);

  const toggleTask = useCallback((id) => {
    dispatch({ type: TASK_ACTIONS.TOGGLE, payload: { id } });
  }, [dispatch]);

  const deleteTask = useCallback((id) => {
    dispatch({ type: TASK_ACTIONS.DELETE, payload: { id } });
  }, [dispatch]);

  const updatePriority = useCallback((id, priority) => {
    dispatch({ type: TASK_ACTIONS.UPDATE_PRIORITY, payload: { id, priority } });
  }, [dispatch]);

  const clearCompleted = useCallback(() => {
    dispatch({ type: TASK_ACTIONS.CLEAR_COMPLETED });
  }, [dispatch]);

  return { addTask, toggleTask, deleteTask, updatePriority, clearCompleted };
}
