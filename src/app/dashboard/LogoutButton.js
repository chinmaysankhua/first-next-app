
"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/logout", {
      method: "POST",
    });

    router.replace("/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
    >
      Logout
    </button>
  );
}
