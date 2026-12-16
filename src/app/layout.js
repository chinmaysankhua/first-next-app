
import "./globals.css";

export const metadata = {
  title: "Products Store",
  description: "Welcome to our Products Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">

        {/* Header */}
        <header className="bg-blue-600 text-white px-6 py-5 shadow-md">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold">
              Products Store
            </h1>
            <p className="text-sm text-blue-100 mt-1">
              Your favorite shopping destination
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white px-6 py-5 text-center">
          <p className="text-sm text-gray-300">
            © 2026 Products Store. All rights reserved.
          </p>
        </footer>

      </body>
    </html>
  );
}
