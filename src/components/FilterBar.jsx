import useTodo from '../hooks/useTodo';

const FilterBar = () => {
  const { filter, setFilter } = useTodo();

  const getButtonStyle = (buttonFilter) => {
    const isActive = filter === buttonFilter;
    return `px-5 py-2 rounded-lg font-medium transition-all duration-200 border ${
      isActive
        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/30'
        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
    }`;
  };

  return (
    <div className="flex flex-row justify-center items-center gap-3 w-full py-4">
      <button
        onClick={() => setFilter('all')}
        className={getButtonStyle('all')}
      >
        All
      </button>
      <button
        onClick={() => setFilter('completed')}
        className={getButtonStyle('completed')}
      >
        Completed
      </button>
      <button
        onClick={() => setFilter('pending')}
        className={getButtonStyle('pending')}
      >
        Pending
      </button>
    </div>
  );
};

export default FilterBar;
