
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "./LogoutButton";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">

        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to your Dashboard
        </h1>

        <div className="mt-6">
          <p className="text-gray-600">
            Name: {session.user?.name}
          </p>

          <p className="text-gray-600 mt-2">
            Email: {session.user?.email}
          </p>
        </div>

        {session.user?.image && (
          <img
            src={session.user.image}
            alt="Profile"
            className="w-20 h-20 rounded-full mt-6"
          />
        )}

        <LogoutButton />

      </div>
    </main>
  );
}
