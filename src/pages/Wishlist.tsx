import { motion } from 'motion/react';
import { useWishlist } from '../context/WishlistContext';
import PropertyCard from '../components/PropertyCard';
import { Heart } from 'lucide-react';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen"
    >
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-brand-red/10 rounded-2xl">
          <Heart className="w-8 h-8 text-brand-red fill-current" />
        </div>
        <div>
          <h1 className="text-5xl font-display font-bold uppercase tracking-tighter">Your <span className="text-transparent bg-clip-text bg-brand-gradient">Wishlist</span></h1>
          <p className="text-gray-500 font-medium">Properties you've curated for future acquisition.</p>
        </div>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {wishlist.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass rounded-[3rem] border-dashed">
          <p className="text-gray-500 text-xl font-display">Your collection is empty.</p>
          <p className="text-gray-600 text-sm mt-2">Explore our listings to find your next masterpiece.</p>
        </div>
      )}
    </motion.div>
  );
}
