"use client";

import Link from "next/link";
import { Home } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 text-white text-xl font-bold">
            <Home />
            Estate Private Limited
          </div>
          <p className="mt-3 text-sm text-gray-400">
            Find your dream home with ease. We provide trusted property listings
            for buying, selling, and renting.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/buy" className="hover:text-white">Buy</Link></li>
            <li><Link href="/rent" className="hover:text-white">Rent</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Property Buying</li>
            <li className="hover:text-white cursor-pointer">Property Selling</li>
            <li className="hover:text-white cursor-pointer">Rental Services</li>
            <li className="hover:text-white cursor-pointer">Property Management</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>📍 Noida , India</li>
            <li>📧 xyxx@realestate.com</li>
            <li>📞 +91 987xxxx10</li>
          </ul>

          {/* Social Icons */}

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} Estate Private Limited. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;