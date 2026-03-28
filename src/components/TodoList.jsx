import { ClipboardList } from 'lucide-react';
import useTodo from '../hooks/useTodo';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { filteredTodos } = useTodo();

  if (filteredTodos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center mt-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <ClipboardList size={48} className="text-gray-400 mb-4" />
        <p className="text-gray-500 font-medium text-lg">No tasks found!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 mt-4 w-full">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
