import React, { useState } from "react";
import axios from "axios";

export default function AuthForm({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState(""); // ✅ add username for register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";

    try {
      const payload = isLogin
        ? { email, password }
        : { username, email, password };

      const res = await axios.post(`http://localhost:5000${endpoint}`, payload);

      if (isLogin) {
        onAuth(res.data.token);
      } else {
        alert("✅ Registered successfully! Please log in.");
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white text-gray-800 p-8 rounded-2xl shadow-lg mt-16">
      <h2 className="text-2xl font-bold text-center mb-6">
        {isLogin ? "Login" : "Register"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />

        <button
          type="submit"
          className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-lg font-semibold"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </form>

      <p
        className="text-center mt-4 text-sm cursor-pointer text-purple-600 hover:text-purple-800"
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? "Create an account" : "Already have an account? Login"}
      </p>
    </div>
  );
}


