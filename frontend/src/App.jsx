import React, { useState, useEffect } from "react";
import AuthForm from "./components/AuthForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
  }, [token]);

  return (
    <div className="p-8 bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 min-h-screen text-white">
      {!token ? (
        <AuthForm onAuth={setToken} />
      ) : (
        <Dashboard authToken={token} onLogout={() => setToken(null)} />
      )}
    </div>
  );
}


