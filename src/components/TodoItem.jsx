import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import useTodo from '../hooks/useTodo';

const TodoItem = ({ todo }) => {
  const { deleteTodo, toggleTodo, editTodo } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="flex flex-row items-center gap-3 bg-white rounded-xl shadow-sm p-4 w-full border border-gray-200 transition-all">
        <input
          type="text"
          className="flex-1 border border-blue-400 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <button
          onClick={handleSave}
          className="bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium text-sm flex items-center shadow-sm"
          title="Save"
        >
          <Check size={16} />
        </button>
        <button
          onClick={handleCancel}
          className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm flex items-center border border-gray-200"
          title="Cancel"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-row items-center gap-3 sm:gap-4 rounded-xl p-3 sm:p-4 w-full border transition-all duration-200 ${
        todo.completed 
          ? 'bg-gray-50 border-gray-100 opacity-75' 
          : 'bg-white border-gray-100 hover:shadow-md'
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer transition-colors flex-shrink-0"
      />
      <span
        className={`flex-1 text-base sm:text-lg transition-colors duration-200 break-words min-w-0 ${
          todo.completed 
            ? 'line-through text-gray-400' 
            : 'text-gray-700 font-medium'
        }`}
      >
        {todo.text}
      </span>
      
      <div className="flex flex-row gap-1 flex-shrink-0">
        {!todo.completed && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-all"
            title="Edit"
          >
            <Pencil size={16} />
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
