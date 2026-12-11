
export default async function ProductDetailsPage({ params }) {
  const { id } = await params;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-lg w-full bg-white border border-gray-300 rounded-xl shadow-md p-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Product {id} details page
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Content coming soon!
        </p>
      </div>
    </main>
  );
}
