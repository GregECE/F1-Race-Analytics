"use client";

import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      login();
      router.push("/");
    } else {
      setErrorMsg("Nom d'utilisateur ou mot de passe incorrect");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0f0f0f]">
      <div className="bg-[#0f0f0f] p-10 rounded-xl shadow-lg w-[300px] text-center">
        <h2 className="text-2xl font-bold mb-8 text-[#e10600] font-[Orbitron,sans-serif]">
          Connexion
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-3 border border-gray-400 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#e10600]"
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 border border-gray-400 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#e10600]"
          />

          <button
            type="submit"
            className="w-full p-3 mt-2 bg-[#e10600] text-white text-base font-semibold rounded-md
                       hover:bg-[#ff1a1a] transition-colors duration-300"
          >
            Se connecter
          </button>
        </form>

        {errorMsg && (
          <div className="text-red-500 text-sm mt-3">{errorMsg}</div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
