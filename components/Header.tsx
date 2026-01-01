"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-serif text-brand-brown tracking-wide">
            Bare
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button className="text-gray-700 hover:text-brand-rose transition-colors font-medium">
                Treatments
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-4">
                <Link href="/treatments/facials" className="block px-6 py-2 hover:bg-brand-cream transition-colors">Advanced Facials</Link>
                <Link href="/treatments/skin-needling" className="block px-6 py-2 hover:bg-brand-cream transition-colors">Skin Needling</Link>
                <Link href="/treatments/consultations" className="block px-6 py-2 hover:bg-brand-cream transition-colors">Consultations</Link>
                <Link href="/treatments/new-clients" className="block px-6 py-2 hover:bg-brand-cream transition-colors">New Clients</Link>
              </div>
            </div>
            <Link href="/shop" className="text-gray-700 hover:text-brand-rose transition-colors font-medium">
              Shop
            </Link>
            <Link href="/approach" className="text-gray-700 hover:text-brand-rose transition-colors font-medium">
              Our Approach
            </Link>
            <Link href="/membership" className="text-gray-700 hover:text-brand-rose transition-colors font-medium">
              Membership
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-brand-rose transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:0755989999" className="text-gray-700 hover:text-brand-rose transition-colors font-medium">
              07 5598 9999
            </a>
            <Link
              href="/book"
              className="bg-brand-rose text-white px-6 py-3 rounded-full hover:bg-brand-nude transition-all duration-300 font-medium shadow-md hover:shadow-lg"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link href="/treatments" className="text-gray-700 hover:text-brand-rose font-medium">
                Treatments
              </Link>
              <Link href="/shop" className="text-gray-700 hover:text-brand-rose font-medium">
                Shop
              </Link>
              <Link href="/approach" className="text-gray-700 hover:text-brand-rose font-medium">
                Our Approach
              </Link>
              <Link href="/membership" className="text-gray-700 hover:text-brand-rose font-medium">
                Membership
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-brand-rose font-medium">
                Contact
              </Link>
              <a href="tel:0755989999" className="text-gray-700 hover:text-brand-rose font-medium">
                07 5598 9999
              </a>
              <Link
                href="/book"
                className="bg-brand-rose text-white px-6 py-3 rounded-full hover:bg-brand-nude transition-all text-center font-medium"
              >
                BOOK NOW
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
