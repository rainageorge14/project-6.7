function TaskFilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-3 mb-6">
      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded ${
          filter === "all"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 rounded ${
          filter === "completed"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("pending")}
        className={`px-4 py-2 rounded ${
          filter === "pending"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Pending
      </button>
    </div>
  );
}

export default TaskFilterBar;