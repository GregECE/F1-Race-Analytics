"use client";

import { useAuth } from "../src/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) router.push("/log");
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return (
      <div className="flex justify-center items-center min-h-screen text-center text-[#f5f5f5]">
        <p className="text-lg font-semibold">
          Redirection vers la page de connexion...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
