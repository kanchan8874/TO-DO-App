import TodoInput from './components/TodoInput';
import FilterBar from './components/FilterBar';
import TaskCounter from './components/TaskCounter';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 font-sans text-gray-900">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100 flex flex-col p-8 space-y-8">
        
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-800">
            Todo App
          </h1>
          <p className="text-gray-500 font-medium">Get things done, one step at a time.</p>
        </header>

        <section>
          <TaskCounter />
        </section>

        <section>
          <TodoInput />
        </section>

        <section className="pt-2">
          <FilterBar />
        </section>

        <section>
          <TodoList />
        </section>

      </div>
    </div>
  );
}

export default App;
