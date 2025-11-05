"use client";
import Link from "next/link";
import { useAuth } from "../src/context/AuthContext";

export default function Nav() {
  const { isLoggedIn, logout } = useAuth();

  const baseLink =
    "no-underline text-[#f5f5f5] font-semibold transition-all duration-300 hover:text-[#e10600]";

  return (
    <nav
      className="flex justify-center gap-8 bg-gradient-to-r from-[#111] to-[#2c2c2c]
                 py-4 px-8 border-b-2 border-[#e10600]"
    >
      <Link href="/" className={baseLink}>
        Home
      </Link>

      {isLoggedIn ? (
        <>
          <Link href="/drivers" className={baseLink}>
            Les pilotes
          </Link>
          <Link href="/results" className={baseLink}>
            Résultats des courses
          </Link>
          <Link href="/stats" className={baseLink}>
            Statistiques & Graphiques
          </Link>
          <Link href="/teams" className={baseLink}>
            Teams
          </Link>

          <button onClick={logout} className={baseLink}>
            Logout
          </button>
        </>
      ) : (
        <Link href="/log" className={baseLink}>
          Login
        </Link>
      )}
    </nav>
  );
}
