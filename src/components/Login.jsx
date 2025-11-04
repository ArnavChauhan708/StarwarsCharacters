import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) setError("Invalid credentials. Try admin / 1234");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden text-white bg-gradient-to-b from-black via-gray-900 to-black">
      {/* 🌠 STARFIELD BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] bg-[length:100px_100px] opacity-[0.02] animate-twinkle" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] bg-[length:150px_150px] opacity-[0.015] animate-twinkle-reverse" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] bg-[length:200px_200px] opacity-[0.01] animate-twinkle" />
      </div>

      {/* ⚡ Heading */}
      <h1 className="relative z-10 mb-10 text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-600 drop-shadow-[0_0_25px_rgba(255,215,0,0.7)] animate-pulse">
        ⚡ Step into the Force ⚡
      </h1>

      {/* ✨ Login Form */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-black/40 backdrop-blur-xl border border-purple-800/40 p-8 rounded-2xl shadow-[0_0_30px_rgba(147,51,234,0.3)] w-80"
      >
        

        <div className="mb-4">
          <label className="block mb-1 text-gray-400">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-gray-900/70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-gray-400">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-gray-900/70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition"
          />
        </div>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          className="relative w-full py-2 rounded-lg font-semibold uppercase tracking-wider
                     text-white bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700
                     shadow-[0_0_15px_rgba(99,102,241,0.4)]
                     hover:shadow-[0_0_25px_rgba(99,102,241,0.8)]
                     hover:scale-105 active:scale-95 transition-all duration-300 ease-out overflow-hidden"
        >
          <span className="relative z-10">Sign In</span>
          <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)] bg-[length:250%_100%] animate-energy" />
        </button>

        <p className="text-gray-400 text-xs mt-4 text-center">
          Demo Login → <strong>admin / 1234</strong>
        </p>
      </form>

      {/* Footer */}
      <p className="absolute bottom-4 right-4 text-sm text-gray-400 opacity-75 tracking-wide">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 drop-shadow-[0_0_10px_rgba(99,102,241,0.7)]">
          Zippie Frontend Assignment
        </span>
      </p>
    </div>
  );
}
