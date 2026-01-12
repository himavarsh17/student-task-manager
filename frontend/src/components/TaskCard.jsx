import api from "../api";

export default function TaskCard({ task, reload }) {
  return (
    <div className="task">
      <input type="checkbox"
        checked={task.completed}
        onChange={() =>
          api.put(`/tasks/${task._id}`, { completed: !task.completed })
             .then(reload)
        } />

      <span className={task.completed ? "done" : ""}>
        {task.title} ({task.priority})
      </span>

      <button onClick={() =>
        api.delete(`/tasks/${task._id}`).then(reload)
      }>❌</button>
    </div>
  );
}
