import { useState } from 'react';
import { Plus } from 'lucide-react';
import useTodo from '../hooks/useTodo';

const TodoInput = () => {
  const [inputValue, setInputValue] = useState('');
  const { addTodo } = useTodo();

  const handleAdd = () => {
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="flex flex-row gap-3 w-full">
      <input
        type="text"
        placeholder="Add a new task..."
        className="flex-1 w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow bg-white text-gray-800"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm flex items-center justify-center min-w-[100px]"
        title="Add Task"
      >
        <Plus size={18} />
      </button>
    </div>
  );
};

export default TodoInput;
