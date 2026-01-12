import { useEffect, useState } from "react";
import api from "./api";
import Login from "./Login";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

export default function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Restore login
  useEffect(() => {
    if (localStorage.getItem("token")) setUser({});
  }, []);

  // Fetch tasks
  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  // Add task
  const addTask = async (e) => {
    e.preventDefault();
    await api.post("/tasks", {
      title,
      description,
      priority,
      dueDate,
    });

    setTitle("");
    setDescription("");
    setPriority("Low");
    setDueDate("");
    fetchTasks();
  };

  // Toggle complete
  const toggleComplete = async (task) => {
    await api.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  // Overdue check
  const isOverdue = (task) => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0);
  };

  // Filter + Search
  const filteredTasks = tasks.filter((task) => {
    const statusMatch =
      filter === "all"
        ? true
        : filter === "completed"
        ? task.completed
        : !task.completed;

    const searchMatch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return statusMatch && searchMatch;
  });

  // Drag & Drop (order saved in DB)
  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(filteredTasks);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    const reordered = items.map((task, index) => ({
      ...task,
      order: index,
    }));

    setTasks(reordered);

    await api.put(
      "/tasks/reorder/all",
      reordered.map((t) => ({
        _id: t._id,
        order: t.order,
      }))
    );
  };

  if (!user) return <Login setUser={setUser} />;

  return (
    <div className="container">
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

      <h1>Student Task Manager</h1>

      {/* Overdue Notification */}
      {tasks.some(isOverdue) && (
        <div className="overdue-alert">
          ⚠️ You have overdue tasks!
        </div>
      )}

      {/* Add Task */}
      <form onSubmit={addTask} className="task-form">
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      {/* Search */}
      <input
        className="search"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>
          Pending
        </button>
        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      {/* Task List */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <ul
              className="task-list"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {filteredTasks.map((task, index) => (
                <Draggable
                  key={task._id}
                  draggableId={task._id}
                  index={index}
                >
                  {(provided) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={isOverdue(task) ? "overdue" : ""}
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleComplete(task)}
                      />

                      <div className="task-text">
                        <span
                          className={`task-title ${
                            task.completed ? "done" : ""
                          }`}
                        >
                          {task.title}
                        </span>

                        {task.description && (
                          <span className="task-desc">
                            {task.description}
                          </span>
                        )}

                        <span className="task-meta">
                          {task.priority} |{" "}
                          {task.dueDate || "No due date"}
                        </span>
                      </div>

                      <div className="task-actions">
                        <button
                          onClick={() =>
                            deleteTask(task._id)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
