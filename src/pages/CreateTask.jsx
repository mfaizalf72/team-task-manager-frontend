import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function CreateTask() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "TODO",
    priority: "HIGH",
    dueDate: "",
    assignedToId: "",
    projectId: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    try {

      await API.post("/tasks", form);

      alert("Task Created Successfully");

      navigate("/tasks");

    } catch (error) {

      console.error(error);
      alert("Failed to create task");
    }
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-xl mx-auto bg-slate-900 p-6 rounded-xl">

        <h1 className="text-3xl font-bold mb-6">
          Create Task
        </h1>

        <div className="space-y-4">

          <div>

            <label className="block mb-2 text-slate-300">
              Task Title
            </label>

            <input
              name="title"
              value={form.title}
              placeholder="Enter task title"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Task Description
            </label>

            <textarea
              name="description"
              value={form.description}
              placeholder="Enter task description"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Task Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white [color-scheme:dark]"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Assign To User ID
            </label>

            <input
              name="assignedToId"
              value={form.assignedToId}
              placeholder="Example: 1"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Project ID
            </label>

            <input
              name="projectId"
              value={form.projectId}
              placeholder="Example: 1"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Task Priority
            </label>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            >
              <option value="HIGH">
                HIGH - Urgent task
              </option>

              <option value="MEDIUM">
                MEDIUM - Normal task
              </option>

              <option value="LOW">
                LOW - Less important task
              </option>

            </select>

          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 p-3 rounded hover:bg-blue-700 transition"
          >
            Create Task
          </button>

        </div>

      </div>

    </div>
  );
}