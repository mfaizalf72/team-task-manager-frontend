import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Projects() {

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    API.get("/projects")
      .then((res) => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        Loading projects...
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        No projects found.
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-3xl font-bold mb-6">
        Projects
      </h1>

      <div className="space-y-4">

        {projects.map((project) => (

          <div
            key={project.id}
            className="bg-slate-900 p-5 rounded-xl"
          >

            <h2 className="text-2xl font-bold">
              {project.projectName}
            </h2>

            <p className="text-slate-400 mt-2">
              {project.description}
            </p>

            <p className="mt-3 text-sm">
              Start: {project.startDate}
            </p>

            <p className="text-sm">
              End: {project.endDate}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}