import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 p-4 px-8 flex justify-between items-center glass-dark rounded-full">
      <Link to="/" className="text-2xl font-display font-bold text-transparent bg-clip-text bg-brand-gradient hover:text-white transition-all duration-300">
        LuxeRealty
      </Link>
      <div className="flex gap-8 text-xs uppercase tracking-widest font-bold text-gray-400 items-center">
        <Link to="/" className="hover:text-brand-red transition-colors">Home</Link>
        <Link to="/listings" className="hover:text-brand-red transition-colors">Listings</Link>
        <Link to="/wishlist" className="hover:text-brand-red transition-colors text-[10px]">Wishlist</Link>
        <Link to="/services" className="hover:text-brand-red transition-colors">Services</Link>
        <Link to="/inquiry" className="hover:text-brand-red transition-colors">
          Inquiry <span className="text-brand-red">({cart.length})</span>
        </Link>
        <Link to="/about" className="hover:text-brand-red transition-colors text-[10px]">About</Link>
        <Link to="/contact" className="hover:text-brand-red transition-colors text-[10px]">Contact</Link>
      </div>
    </nav>
  );
}
