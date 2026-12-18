
import LoginButton from "./LoginButton";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">

        <h1 className="text-3xl font-bold text-center text-gray-900">
          Chinmay Store
        </h1>

        <p className="text-gray-500 text-center mt-3 mb-8">
          Sign in to continue shopping
        </p>

        <LoginButton />

      </div>
    </main>
  );
}
