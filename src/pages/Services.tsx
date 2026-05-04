import { motion } from 'motion/react';
import { Home, Key, Users, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Services() {
  const navigate = useNavigate();
  const services = [
    {
      title: "Buy Property",
      icon: <Home className="w-8 h-8 text-red-600" />,
      desc: "Access our exclusive portfolio of luxury estates, penthouses, and waterfront villas."
    },
    {
      title: "Sell Property",
      icon: <Briefcase className="w-8 h-8 text-red-600" />,
      desc: "Maximum market visibility and expert negotiation to ensure the premium value for your asset."
    },
    {
      title: "Rental Services",
      icon: <Key className="w-8 h-8 text-red-600" />,
      desc: "High-end leasing solutions for both short-term stays and long-term luxury residences."
    },
    {
      title: "Property Management",
      icon: <Users className="w-8 h-8 text-red-600" />,
      desc: "Comprehensive care for your real estate investments, from maintenance to tenant relations."
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center space-y-6 mb-20">
        <h2 className="text-6xl md:text-7xl font-display font-bold uppercase tracking-tighter">Our <span className="text-transparent bg-clip-text bg-brand-gradient">Services</span></h2>
        <p className="text-gray-500 max-w-xl mx-auto font-medium tracking-wide">Providing bespoke end-to-end luxury real estate solutions with absolute discretion and market-leading expertise.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -12 }}
            className="glass-dark p-10 rounded-[2.5rem] hover:border-brand-red/30 transition-all group relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-red/5 rounded-full blur-2xl group-hover:bg-brand-red/10 transition-colors" />
            <div className="mb-8 p-5 bg-white/5 w-fit rounded-2xl group-hover:bg-brand-red/10 group-hover:scale-110 transition-all duration-500">
              {service.icon}
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 tracking-tight">{service.title}</h3>
            <p className="text-gray-500 leading-relaxed text-sm font-medium">{service.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-32 p-16 glass rounded-[4rem] text-center space-y-8 relative overflow-hidden border-brand-red/20 shadow-brand-red/10">
        <div className="absolute inset-0 bg-brand-glow opacity-30 pointer-events-none" />
        <h3 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase italic">Ready to acquire <br className="hidden md:block" /> your next masterpiece?</h3>
        <p className="text-gray-400 max-w-xl mx-auto font-medium tracking-wide">Join an elite circle of homeowners who trust LuxeRealty for their most significant lifestyle investments.</p>
        <button 
          onClick={() => navigate('/listings')}
          className="bg-brand-gradient text-white px-12 py-5 rounded-full font-display font-bold uppercase tracking-widest text-xs hover:scale-105 transition shadow-2xl shadow-brand-red/20"
        >
          Explore Collection
        </button>
      </div>
    </motion.div>
  );
}
