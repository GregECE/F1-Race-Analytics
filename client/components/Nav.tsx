"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link href="/">Home</Link> |{" "}
      <Link href="/about">About</Link> |{" "}
      <Link href="/contacts">Contacts</Link> |{" "}
      <Link href="/articles">Articles</Link>
    </nav>
  );
}
