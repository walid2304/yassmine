'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">🌍 Tourism</Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="hover:text-blue-200 transition">Home</Link>
          <Link href="/catalog" className="hover:text-blue-200 transition">Catalog</Link>
          <Link href="/transport" className="hover:text-blue-200 transition">Transport</Link>
          <Link href="/rentals" className="hover:text-blue-200 transition">Car Rentals</Link>
          <Link href="/support" className="hover:text-blue-200 transition">Support</Link>
          <Link href="/account" className="hover:text-blue-200 transition">Account</Link>
          <Link href="/admin/dashboard" className="hover:text-blue-200 transition text-sm">Admin</Link>
        </nav>

        {/* Auth Links */}
        <div className="hidden md:flex gap-4">
          <Link href="/auth/login" className="px-4 py-2 border border-white rounded hover:bg-blue-700 transition">
            Login
          </Link>
          <Link href="/auth/register" className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-100 transition font-semibold">
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-700 px-4 py-4 space-y-2">
          <Link href="/" className="block hover:text-blue-200 py-2">Home</Link>
          <Link href="/catalog" className="block hover:text-blue-200 py-2">Catalog</Link>
          <Link href="/transport" className="block hover:text-blue-200 py-2">Transport</Link>
          <Link href="/rentals" className="block hover:text-blue-200 py-2">Car Rentals</Link>
          <Link href="/support" className="block hover:text-blue-200 py-2">Support</Link>
          <Link href="/account" className="block hover:text-blue-200 py-2">Account</Link>
          <Link href="/auth/login" className="block hover:text-blue-200 py-2">Login</Link>
          <Link href="/auth/register" className="block hover:text-blue-200 py-2">Register</Link>
        </div>
      )}
    </header>
  );
}
