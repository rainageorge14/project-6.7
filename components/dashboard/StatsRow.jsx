import StatCard from "../shared/StatCard";

function StatsRow({ totalTasks, completedTasks, pendingTasks }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <StatCard title="Total Tasks" value={totalTasks} />

      <StatCard title="Completed" value={completedTasks} />

      <StatCard title="Pending" value={pendingTasks} />
    </div>
  );
}

export default StatsRow;