import { motion } from 'motion/react';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';

export default function Listings() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-10 pt-28 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-display font-bold mb-10">Premium Listings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </motion.div>
  );
}
