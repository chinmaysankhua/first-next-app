export const metadata = {
  title: "This is Homepage",
  description: "Welcome to Chinmay Store, your destination for quality products.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
          Welcome to the Products Store
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Discover amazing products at great prices.
        </p>
      </div>
    </main>
  );
}
