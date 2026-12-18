import Link from "next/link";
import { auth } from "@/../auth";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);

  if (!res.ok) {
    return {
      title: "Product Not Found - Products Store",
    };
  }

  const product = await res.json();

  return {
    title: `${product.title} - Products Store`,
    description: product.description,
  };
}


export default async function ProductDetailsPage({ params }) {

  const session = await auth();

  if (!session) {
    redirect("/login");
  }
  const { id } = await params;

  let product = null;

  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error("Product not found");
    }

    product = await response.json();
  } catch (error) {
    console.error(error);
  }

  if (!product) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <h1 className="text-2xl font-bold text-red-600">Product Not Found</h1>

          <Link
            href="/products"
            className="inline-block mt-5 text-blue-600 hover:underline"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/products"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Back to Products
        </Link>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 md:p-10 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-center justify-center">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-72 object-contain"
              />
            </div>

            {/* <div className="flex items-center justify-center">
              <img
                src="/images/products.png"
                alt="Product image"
                className="w-full h-72 object-contain rounded-lg"
              />
            </div> */}

            <div>
              <p className="text-sm text-blue-600 font-medium uppercase">
                {product.category}
              </p>

              <h1 className="text-3xl font-bold text-gray-900 mt-3">
                {product.title}
              </h1>

              <p className="text-gray-600 mt-4">{product.description}</p>

              <p className="text-3xl font-bold text-blue-600 mt-6">
                ${product.price}
              </p>

              <div className="mt-6 space-y-2 text-gray-700">
                <p>
                  <strong>Brand:</strong> {product.brand || "N/A"}
                </p>

                <p>
                  <strong>Rating:</strong> ⭐ {product.rating}
                </p>

                <p>
                  <strong>Stock:</strong> {product.stock}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
