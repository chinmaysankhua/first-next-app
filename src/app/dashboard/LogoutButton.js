
"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({
        callbackUrl: "/login",
      })}
      className="mt-8 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
    >
      Logout
    </button>
  );
}
