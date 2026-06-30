import Link from "next/link";
import { Search, ShoppingBag, User, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold tracking-widest">
            IDIGAM
          </h1>
          <p className="text-xs uppercase tracking-[0.35em] text-gray-500">
            Luxury Wears
          </p>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/men">Men</Link></li>
          <li><Link href="/women">Women</Link></li>
          <li><Link href="/collections">Collections</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <Search className="w-5 h-5 cursor-pointer" />
          <ShoppingBag className="w-5 h-5 cursor-pointer" />
          <User className="w-5 h-5 cursor-pointer" />
          <Menu className="w-6 h-6 cursor-pointer lg:hidden" />
        </div>

      </nav>
    </header>
  );
}