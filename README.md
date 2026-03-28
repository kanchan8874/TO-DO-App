# Todo App

## Description
A React Todo Application to create, manage, and filter tasks.

## Tech Stack
- React 18 (Functional Components)
- Vite
- TailwindCSS v3
- Context API + useReducer
- localStorage for persistence

## Bonus Features Implemented
- Edit todo
- Task counter stats
- localStorage persistence

## Getting Started
```bash
git clone <repo-url>
cd todo-app
npm install
npm run dev
```

## Folder Structure
```
src/
├── components/
│   ├── TodoInput.jsx
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   ├── FilterBar.jsx
│   └── TaskCounter.jsx
├── context/
│   └── TodoContext.jsx
├── hooks/
│   └── useTodo.js
├── App.jsx
└── main.jsx
```

## State Management
- Context API with `useReducer`.
- `useCallback` used for all action functions.
- `useMemo` used for `filteredTodos` and `stats`.
