import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!data) {
    return <div className="text-white p-6">Loading dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Total Projects" value={data.totalProjects} />
        <Card title="Total Tasks" value={data.totalTasks} />
        <Card title="Completed" value={data.completedTasks} />
        <Card title="Pending" value={data.pendingTasks} />
        <Card title="In Progress" value={data.inProgressTasks} />
        <Card title="Overdue" value={data.overdueTasks} />
        <Card title="My Assigned Tasks" value={data.myAssignedTasks} />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl shadow">
      <p className="text-slate-400">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}