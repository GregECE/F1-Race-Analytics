"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <Link href="/">Home</Link> |{" "}
      <Link href="/drivers">Les pilotes</Link> |{" "}
      <Link href="/results">Résultats des courses</Link> |{" "}
      <Link href="/stats">Statistiques & Graphiques</Link> |{" "}
    </nav>
  );
}
