import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#121212] border-t border-gray-800 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-linear-to-r from-red-600 to-red-800">
            LuxeRealty
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Leading the luxury real estate market with premium properties and unmatched expertise since 2012.
          </p>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-bold">Quick Links</h4>
          <ul className="text-gray-500 text-sm space-y-3">
            <li><Link to="/" className="hover:text-red-500 transition">Home</Link></li>
            <li><Link to="/listings" className="hover:text-red-500 transition">Listings</Link></li>
            <li><Link to="/services" className="hover:text-red-500 transition">Services</Link></li>
            <li><Link to="/blog" className="hover:text-red-500 transition">Our Blog</Link></li>
            <li><Link to="/about" className="hover:text-red-500 transition">About Us</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold">Services</h4>
          <ul className="text-gray-500 text-sm space-y-3">
            <li><Link to="/listings" className="hover:text-red-500 transition">Buy Property</Link></li>
            <li><Link to="/sell" className="hover:text-red-500 transition">Sell Property</Link></li>
            <li><Link to="/services" className="hover:text-red-500 transition">Management</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold">Newsletter</h4>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-black/50 border border-gray-700 rounded-xl px-4 py-2 text-sm focus:border-red-600 outline-none w-full"
            />
            <button className="bg-red-600 p-2 rounded-xl hover:bg-red-700 transition">→</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2026 LuxeRealty Global. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/admin" className="hover:text-red-600 transition">Admin Access</Link>
          <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
