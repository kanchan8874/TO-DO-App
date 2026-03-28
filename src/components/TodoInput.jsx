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
        className="flex-1 w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 transition-all bg-white text-gray-800"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all font-medium shadow-sm flex items-center justify-center min-w-[80px] sm:min-w-[100px]"
        title="Add Task"
      >
        <Plus size={18} />
      </button>
    </div>
  );
};

export default TodoInput;
