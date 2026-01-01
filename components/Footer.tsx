import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif mb-4">Bare</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Holistic skincare and aesthetic treatments in the heart of Currumbin, Gold Coast.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-brand-cream">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/treatments" className="text-gray-300 hover:text-white transition-colors">Treatments</Link></li>
              <li><Link href="/shop" className="text-gray-300 hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/approach" className="text-gray-300 hover:text-white transition-colors">Our Approach</Link></li>
              <li><Link href="/membership" className="text-gray-300 hover:text-white transition-colors">Membership</Link></li>
              <li><Link href="/book" className="text-gray-300 hover:text-white transition-colors">Book Now</Link></li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-semibold mb-4 text-brand-cream">Popular Treatments</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/treatments/skin-needling" className="text-gray-300 hover:text-white transition-colors">Skin Needling</Link></li>
              <li><Link href="/treatments/plasma-glow" className="text-gray-300 hover:text-white transition-colors">Plasma Glow Facial</Link></li>
              <li><Link href="/treatments/liquid-needling" className="text-gray-300 hover:text-white transition-colors">Liquid Needling</Link></li>
              <li><Link href="/treatments/consultations" className="text-gray-300 hover:text-white transition-colors">Skin Consultations</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-brand-cream">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <p className="font-medium text-white">Location</p>
                <p>Currumbin, Gold Coast<br />Queensland, Australia</p>
              </li>
              <li>
                <p className="font-medium text-white">Phone</p>
                <a href="tel:0755989999" className="hover:text-white transition-colors">07 5598 9999</a>
              </li>
              <li>
                <p className="font-medium text-white">Service Areas</p>
                <p>Gold Coast • Northern Rivers</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Bare Skin & Aesthetics. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
