
import Link from "next/link";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Products Page
        </h1>

        <p className="text-gray-600 mb-8">
          Welcome to our products store. Explore our available products below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {Array.from({ length: 10 }, (_, index) => {
            const productId = index + 1;

            return (
              <Link
                key={productId}
                href={`/products/${productId}`}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all duration-200"
              >
                <h2 className="text-lg font-semibold text-gray-800">
                  Product {productId}
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  View product details →
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
