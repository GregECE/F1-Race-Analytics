"use client";
import React, { useState } from "react";
import styles from "./log.module.css";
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
      login(); // 👈 active l’état global
      router.push("/"); // redirige vers home
    } else {
      setErrorMsg("Nom d'utilisateur ou mot de passe incorrect");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h2 className={styles.title}>Connexion</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className={styles.formInput}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={styles.formInput}
          />
          <button type="submit" className={styles.formButton}>
            Se connecter
          </button>
        </form>
        {errorMsg && <div className={styles.error}>{errorMsg}</div>}
      </div>
    </div>
  );
};

export default LoginPage;
