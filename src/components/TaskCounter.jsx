import useTodo from '../hooks/useTodo';

const TaskCounter = () => {
  const { stats } = useTodo();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 sm:p-5 shadow-sm flex flex-col items-center justify-center transition-transform hover:scale-105">
        <span className="text-3xl sm:text-4xl font-extrabold text-blue-600">{stats.total}</span>
        <span className="text-[10px] sm:text-sm font-semibold text-blue-800 tracking-wide uppercase mt-1 sm:mt-2">Total Tasks</span>
      </div>
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 sm:p-5 shadow-sm flex flex-col items-center justify-center transition-transform hover:scale-105">
        <span className="text-3xl sm:text-4xl font-extrabold text-emerald-600">{stats.completed}</span>
        <span className="text-[10px] sm:text-sm font-semibold text-emerald-800 tracking-wide uppercase mt-1 sm:mt-2">Completed</span>
      </div>
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 sm:p-5 shadow-sm flex flex-col items-center justify-center transition-transform hover:scale-105">
        <span className="text-3xl sm:text-4xl font-extrabold text-amber-600">{stats.pending}</span>
        <span className="text-[10px] sm:text-sm font-semibold text-amber-800 tracking-wide uppercase mt-1 sm:mt-2">Pending</span>
      </div>
    </div>
  );
};

export default TaskCounter;
