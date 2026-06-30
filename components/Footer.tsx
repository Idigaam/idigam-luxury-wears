import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-4">

        <div>
          <h2 className="text-2xl font-bold text-white">
            IDIGAM
          </h2>

          <p className="mt-4">
            Luxury fashion designed for confidence,
            elegance and comfort.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Shop
          </h3>

          <ul className="space-y-3">
            <li><Link href="/products">All Products</Link></li>
            <li><Link href="/men">Men</Link></li>
            <li><Link href="/women">Women</Link></li>
            <li><Link href="/accessories">Accessories</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Customer Care
          </h3>

          <ul className="space-y-3">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Contact
          </h3>

          <p>Email: support@idigamluxurywears.com</p>
          <p className="mt-2">Phone: +234 7043034208</p>
          <p className="mt-2">Nigeria</p>
        </div>

      </div>

      <div className="border-t border-gray-700 py-6 text-center text-sm">
        © 2026 Idigam Luxury Wears. All rights reserved.
      </div>

    </footer>
  );
}