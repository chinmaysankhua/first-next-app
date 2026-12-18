import { auth } from "@/../auth";
import { redirect } from "next/navigation";
import Link from "next/link";
export const metadata = {
  title: "Products Store - Products List",
  description: "Browse our collection of products.",
};
export default async function ProductsPage() {
  let products = [];
  const session = await auth();

  if (!session) {
    redirect("/login");
  }
  try {
    const response = await fetch(
      "https://dummyjson.com/products",
      {
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    products = data.products;
  } catch (error) {
    console.error(error);
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Our Products
        </h1>

        <p className="text-gray-600 mb-8">
          Explore our collection of products.
        </p>

        {products.length === 0 ? (
          <p className="text-red-600">
            Unable to load products. Please try again later.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((product) => (
              <Link
                href={`/products/${product.id}`}
                key={product.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-48 object-contain mb-4"
                />

                <h2 className="text-lg font-semibold text-gray-900">
                  {product.title}
                </h2>

                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                  {product.description}
                </p>

                <p className="text-xl font-bold text-blue-600 mt-4">
                  ${product.price}
                </p>

                <span className="inline-block mt-4 text-blue-600 font-medium">
                  View Details →
                </span>
              </Link>
            ))}

          </div>
        )}
      </div>
    </main>
  );
}
