import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function CreateProject() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    projectName: "",
    description: "",
    startDate: "",
    endDate: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    try {

      await API.post("/projects", form);

      alert("Project Created Successfully");

      navigate("/projects");

    } catch (error) {

      console.error(error);
      alert("Failed to create project");
    }
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-xl mx-auto bg-slate-900 p-6 rounded-xl">

        <h1 className="text-3xl font-bold mb-6">
          Create Project
        </h1>

        <div className="space-y-4">

          <div>

            <label className="block mb-2 text-slate-300">
              Project Name
            </label>

            <input
              name="projectName"
              value={form.projectName}
              placeholder="Enter project name"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Project Description
            </label>

            <textarea
              name="description"
              value={form.description}
              placeholder="Enter project description"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Project Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white [color-scheme:dark]"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-300">
              Project End Date
            </label>

            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800 text-white [color-scheme:dark]"
            />

          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-green-600 p-3 rounded hover:bg-green-700 transition"
          >
            Create Project
          </button>

        </div>

      </div>

    </div>
  );
}