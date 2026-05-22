import { useState } from "react";

function AddTaskInput({ addTask }) {
  const [taskTitle, setTaskTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!taskTitle.trim()) return;

    addTask(taskTitle);
    setTaskTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <input
        type="text"
        placeholder="Enter task..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Add Task
      </button>
    </form>
  );
}

export default AddTaskInput;