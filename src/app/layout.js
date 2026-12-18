import AuthSessionProvider from "./SessionProvider";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import AuthButton from "./AuthButton";
export const metadata = {
  title: "Products Store",
  description: "Welcome to our Products Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        <AuthSessionProvider>
        {/* Header */}
        <header className="bg-blue-600 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Logo and Site Title */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="Chinmay Store"
                width={280}
                height={90}
                priority
                className="h-16 w-auto object-contain"
              />
            </Link>

            {/* Navigation */}
            <nav className="flex items-center gap-6">
              <Link href="/" className="hover:text-blue-200 transition">
                Home
              </Link>

              <Link href="/products" className="hover:text-blue-200 transition">
                Products
              </Link>
              <AuthButton />
            </nav>
          </div>
        </header>

        {/* Page Content */}

        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white px-6 py-5 text-center">
          <p className="text-sm text-gray-300">
            © 2026 Products Store. All rights reserved.
          </p>
        </footer>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
