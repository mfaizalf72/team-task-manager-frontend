import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="bg-slate-900 text-white p-4 flex items-center gap-4">
      <h1 className="font-bold text-xl mr-6">Team Task Manager</h1>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/tasks">My Tasks</Link>
      <Link to="/projects">Projects</Link>

      {role === "ADMIN" && (
        <>
          <Link to="/create-task">Create Task</Link>
          <Link to="/create-project">Create Project</Link>
        </>
      )}

      <div className="ml-auto flex items-center gap-4">
        <span className="text-slate-400">
          {name} ({role})
        </span>

        <button onClick={logout} className="text-red-400">
          Logout
        </button>
      </div>
    </div>
  );
}