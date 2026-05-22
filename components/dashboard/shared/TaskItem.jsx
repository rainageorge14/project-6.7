function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm mb-3">
      <div>
        <h3
          className={`font-medium ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Priority: {task.priority}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => toggleTask(task.id)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;