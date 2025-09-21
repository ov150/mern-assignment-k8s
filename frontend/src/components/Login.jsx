import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/actions";
import { apiLogin } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await apiLogin({ email, password });
      dispatch(loginSuccess(res.token, res.user));
      if (res.user.role === "ADMIN") {
        navigate("/admin");
        return;
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Invalid credentials");
    }
  }

  return (

    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md max-w-sm mx-auto space-y-4">
      <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
      >
        Login
      </button>

      {error && <p className="text-red-500 text-center">{error}</p>}
    </form>

  );
}
