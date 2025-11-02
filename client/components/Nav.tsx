"use client";
import Link from "next/link";
import { useAuth } from "../src/context/AuthContext";
import styles from "./Nav.module.css";

export default function Nav() {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.navLink}>Home</Link>
      {isLoggedIn ? (
        <>
          <Link href="/drivers" className={styles.navLink}>Les pilotes</Link>
          <Link href="/results" className={styles.navLink}>Résultats des courses</Link>
          <Link href="/stats" className={styles.navLink}>Statistiques & Graphiques</Link>
          <Link href="/teams" className={styles.navLink}>Teams</Link>
          <button onClick={logout} className={styles.navLink}>Logout</button>
        </>
      ) : (
        <Link href="/log" className={styles.navLink}>Login</Link>
      )}
    </nav>
  );
}
