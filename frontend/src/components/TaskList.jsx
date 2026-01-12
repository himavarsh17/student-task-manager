import TaskCard from "./TaskCard";

export default function TaskList({ tasks, filter, reload }) {
  const filtered = tasks.filter(t => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return filtered.map(t =>
    <TaskCard key={t._id} task={t} reload={reload} />
  );
}
