
"use client";

import { signIn } from "next-auth/react";

export default function LoginButton() {
  return (
    <button
      onClick={() => signIn("google", {
        callbackUrl: "/dashboard",
      })}
      className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 rounded-lg px-5 py-3 text-gray-800 font-medium shadow-sm hover:bg-gray-50 transition"
    >
      <span>Sign in with Google</span>
    </button>
  );
}
