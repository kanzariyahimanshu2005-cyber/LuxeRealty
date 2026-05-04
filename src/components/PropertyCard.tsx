import { motion } from 'motion/react';
import { Property } from '../data/properties';
import Button from './Button';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

interface Props {
  property: Property;
  key?: string;
}

export default function PropertyCard({ property }: Props) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const saved = isInWishlist(property.id);
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -12, transition: { duration: 0.4 } }}
      viewport={{ once: true }}
      className="glass rounded-[2rem] overflow-hidden group relative"
    >
      <div className="relative overflow-hidden h-72">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 left-4">
          <span className="bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            {property.type}
          </span>
        </div>
        <button 
          onClick={() => toggleWishlist(property)}
          className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md border transition-all duration-300 ${
            saved ? 'bg-brand-red border-brand-red text-white' : 'bg-black/20 border-white/10 text-white hover:bg-white/10'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>
      
      <div className="p-8 space-y-6">
        <div>
          <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-brand-red transition-colors">{property.title}</h3>
          <p className="text-gray-500 text-sm tracking-wide font-medium">{property.location}</p>
        </div>

        <div className="flex justify-between items-center py-4 border-y border-white/5 text-xs text-gray-400 font-bold uppercase tracking-widest">
          <span className="flex items-center gap-2">{property.bedrooms} Bed</span>
          <span className="flex items-center gap-2">{property.bathrooms} Bath</span>
          <span className="text-brand-red font-mono text-lg lowercase tracking-tighter">
            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(property.price)}
          </span>
        </div>

        <div className="flex gap-4">
          <Link to={`/property/${property.id}`} className="flex-1">
            <Button variant="outline" className="w-full">Details</Button>
          </Link>
          <Button className="flex-1" onClick={() => addToCart(property)}>Add</Button>
        </div>
      </div>
    </motion.div>
  );
}
