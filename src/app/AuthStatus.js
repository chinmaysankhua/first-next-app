
"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function AuthStatus() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading session...</p>;
  }

  if (session) {
    return (
      <div className="flex items-center gap-4">
        <span className="text-sm">
          Hi, {session.user?.name}
        </span>

        <button
          onClick={() => signOut({
            callbackUrl: "/login",
          })}
          className="text-sm font-medium hover:underline"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn("google")}
      className="text-sm font-medium hover:underline"
    >
      Sign in
    </button>
  );
}
