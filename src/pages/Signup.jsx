import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "MEMBER",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", form);
      alert("Signup Successful");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Signup Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="bg-slate-900 p-8 rounded-xl w-96">
        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Signup
        </h1>

        <input
          name="name"
          placeholder="Name"
          className="w-full p-3 mb-4 rounded bg-slate-800 text-white"
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-slate-800 text-white"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-slate-800 text-white"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full p-3 mb-4 rounded bg-slate-800 text-white"
          onChange={handleChange}
        >
          <option value="MEMBER">Member</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button
          onClick={handleSignup}
          className="w-full bg-green-600 text-white p-3 rounded"
        >
          Signup
        </button>

        <p className="text-slate-400 text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}