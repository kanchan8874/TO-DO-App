import { createContext, useReducer, useEffect, useCallback, useMemo } from 'react';

export const TodoContext = createContext(null);

const initialState = {
  todos: [],
  filter: "all"
};

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_TODOS':
      return { ...state, todos: action.payload };
    case 'ADD_TODO':
      return { ...state, todos: [action.payload, ...state.todos] };
    case 'DELETE_TODO':
      return { ...state, todos: state.todos.filter(todo => todo.id !== action.payload) };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        )
      };
    case 'EDIT_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo
        )
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('todos_v1');
      if (saved) {
        dispatch({ type: 'LOAD_TODOS', payload: JSON.parse(saved) });
      }
    } catch (e) {
      console.error("Failed to parse todos_v1 from localStorage", e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos_v1', JSON.stringify(state.todos));
  }, [state.todos]);

  const addTodo = useCallback((text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    
    const newTodo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      createdAt: Date.now()
    };
    dispatch({ type: 'ADD_TODO', payload: newTodo });
  }, []);

  const deleteTodo = useCallback((id) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  }, []);

  const toggleTodo = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, []);

  const editTodo = useCallback((id, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: 'EDIT_TODO', payload: { id, text: trimmed } });
  }, []);

  const setFilter = useCallback((value) => {
    dispatch({ type: 'SET_FILTER', payload: value });
  }, []);

  const filteredTodos = useMemo(() => {
    if (state.filter === 'completed') return state.todos.filter(t => t.completed);
    if (state.filter === 'pending') return state.todos.filter(t => !t.completed);
    return state.todos; /* "all" or default */
  }, [state.todos, state.filter]);

  const stats = useMemo(() => {
    const total = state.todos.length;
    const completed = state.todos.filter(t => t.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [state.todos]);

  return (
    <TodoContext.Provider value={{
      todos: state.todos,
      filter: state.filter,
      filteredTodos,
      stats,
      addTodo,
      deleteTodo,
      toggleTodo,
      editTodo,
      setFilter
    }}>
      {children}
    </TodoContext.Provider>
  );
};
