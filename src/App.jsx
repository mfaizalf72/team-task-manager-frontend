import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Projects from "./pages/Projects";
import CreateTask from "./pages/CreateTask";
import CreateProject from "./pages/CreateProject";
import Signup from "./pages/Signup";

import Navbar from "./components/Navbar";
import PrivateRoute from "./routes/PrivateRoute";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function App() {

  return (

    <Routes>

      <Route path="/signup" element={<Signup />} />

      <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/tasks"
        element={
          <PrivateRoute>
            <Layout>
              <MyTasks />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/projects"
        element={
          <PrivateRoute>
            <Layout>
              <Projects />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/create-task"
        element={
          <PrivateRoute>
            <Layout>
              <CreateTask />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/create-project"
        element={
          <PrivateRoute>
            <Layout>
              <CreateProject />
            </Layout>
          </PrivateRoute>
        }
      />

    </Routes>
  );
}

export default App;