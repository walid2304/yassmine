'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4">About</h3>
          <p className="text-gray-400">Your trusted platform for booking transport and discovering tourist destinations.</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>
          <ul className="text-gray-400 space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/catalog" className="hover:text-white">Catalog</Link></li>
            <li><Link href="/transport" className="hover:text-white">Transport</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Support</h3>
          <ul className="text-gray-400 space-y-2">
            <li><Link href="/support" className="hover:text-white">Help Center</Link></li>
            <li><Link href="/" className="hover:text-white">Contact Us</Link></li>
            <li><Link href="/" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Legal</h3>
          <ul className="text-gray-400 space-y-2">
            <li><Link href="/" className="hover:text-white">Terms</Link></li>
            <li><Link href="/" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/" className="hover:text-white">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2024 Tourism Platform. All rights reserved.</p>
      </div>
    </footer>
  );
}
