import { useState } from "react";
import api from "../api";

export default function AddTaskForm({ reload }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "low",
    dueDate: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/tasks", form);
    setForm({ title:"", description:"", priority:"low", dueDate:"" });
    reload();
  };

  return (
    <form onSubmit={submit}>
      <input required placeholder="Title"
        value={form.title}
        onChange={e=>setForm({...form,title:e.target.value})} />

      <textarea placeholder="Description"
        onChange={e=>setForm({...form,description:e.target.value})} />

      <select
        value={form.priority}
        onChange={e=>setForm({...form,priority:e.target.value})}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input type="date"
        onChange={e=>setForm({...form,dueDate:e.target.value})} />

      <button>Add Task</button>
    </form>
  );
}
