import useTodo from '../hooks/useTodo';

const FilterBar = () => {
  const { filter, setFilter } = useTodo();

  const getButtonStyle = (buttonFilter) => {
    const isActive = filter === buttonFilter;
    return `px-4 sm:px-5 py-2 rounded-lg font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-white shadow text-blue-600'
        : 'text-gray-500 hover:text-gray-700'
    }`;
  };

  return (
    <div className="bg-gray-100 p-1 rounded-xl flex flex-row flex-wrap justify-center items-center gap-1 w-full">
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
