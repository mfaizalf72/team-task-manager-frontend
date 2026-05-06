import { useEffect, useState } from "react";
import API from "../api/axios";

export default function MyTasks() {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {

    try {

      const res = await API.get("/tasks/my");

      setTasks(res.data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const updateStatus = async (taskId, status) => {

    try {

      await API.patch(
        `/tasks/${taskId}/status?status=${status}`
      );

      fetchTasks();

    } catch (error) {

      console.error(error);
      alert("Failed to update task");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        Loading tasks...
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        No tasks assigned yet.
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-3xl font-bold mb-6">
        My Tasks
      </h1>

      <div className="space-y-4">

        {tasks.map((task) => (

          <div
            key={task.id}
            className="bg-slate-900 p-5 rounded-xl"
          >

            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p className="text-slate-400">
              {task.description}
            </p>

            <div className="flex gap-3 mt-3">

              <span className="bg-blue-600 px-3 py-1 rounded">
                {task.status}
              </span>

              <span className="bg-orange-600 px-3 py-1 rounded">
                {task.priority}
              </span>

            </div>

            <p className="mt-3 text-sm text-slate-400">
              Due Date: {task.dueDate}
            </p>

            <div className="flex gap-3 mt-4">

              <button
                onClick={() =>
                  updateStatus(task.id, "IN_PROGRESS")
                }
                className="bg-yellow-600 px-4 py-2 rounded"
              >
                Start
              </button>

              <button
                onClick={() =>
                  updateStatus(task.id, "COMPLETED")
                }
                className="bg-green-600 px-4 py-2 rounded"
              >
                Complete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}