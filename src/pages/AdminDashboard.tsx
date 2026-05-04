import { motion, AnimatePresence } from 'motion/react';
import { properties, Property } from '../data/properties';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { LayoutDashboard, Home, MessageSquare, TrendingUp, Plus, Trash2, Edit, X } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function AdminDashboard() {
  const { cart } = useCart();
  const [localProperties, setLocalProperties] = useState(properties);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState<Partial<Property>>({
    title: '',
    price: 0,
    location: '',
    type: 'Villa',
    bedrooms: 1,
    bathrooms: 1,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800'
  });

  const stats = [
    { label: 'Total Listings', value: localProperties.length, icon: <Home />, color: 'text-blue-500' },
    { label: 'Active Inquiries', value: cart.length, icon: <MessageSquare />, color: 'text-red-500' },
    { label: 'Est. Portfolio Value', value: '₹36.1 Cr', icon: <TrendingUp />, color: 'text-green-500' },
  ];

  const handleDelete = (id: string) => {
    setLocalProperties(prev => prev.filter(p => p.id !== id));
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newProp: Property = {
      ...formData as Property,
      id: (localProperties.length + 1).toString(),
    };
    setLocalProperties([newProp, ...localProperties]);
    setShowAddModal(false);
    setFormData({
      title: '',
      price: 0,
      location: '',
      type: 'Villa',
      bedrooms: 1,
      bathrooms: 1,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800'
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-28 pb-10 px-6 max-w-7xl mx-auto flex gap-10"
    >
      {/* Sidebar */}
      <aside className="hidden lg:block w-64 space-y-8">
        <div className="glass p-6 rounded-[2rem] space-y-2">
          <div className="flex items-center gap-3 text-brand-red font-display font-bold mb-8 uppercase tracking-widest text-sm">
            <LayoutDashboard className="w-5 h-5 shadow-brand-red/50" />
            Admin Panel
          </div>
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 p-4 bg-brand-red/10 text-brand-red rounded-2xl text-xs font-bold uppercase tracking-widest transition-all">
              <Home className="w-4 h-4" /> Properties
            </button>
            <button className="w-full flex items-center gap-3 p-4 text-gray-500 hover:text-white rounded-2xl text-xs font-bold uppercase tracking-widest transition-all hover:bg-white/5">
              <MessageSquare className="w-4 h-4" /> Inquiries
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h2 className="text-5xl font-display font-bold">Dashboard</h2>
            <p className="text-gray-500 font-medium tracking-wide">Welcome back, Administrator.</p>
          </div>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-3 px-8"
          >
            <Plus className="w-5 h-5" /> Add Property
          </Button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="glass p-8 rounded-[2rem] flex items-center gap-6 hover:border-brand-red/30 transition-colors group">
              <div className={`p-5 rounded-2xl bg-dark-bg ${stat.color} group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">{stat.label}</p>
                <p className="text-3xl font-display font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Property Table */}
        <div className="glass rounded-[2rem] overflow-hidden">
          <div className="p-8 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-display font-bold text-2xl">Manage <span className="text-brand-red">Listings</span></h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Live System</span>
            </div>
          </div>
          <div className="overflow-x-auto px-4 pb-4">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                  <th className="px-6 py-8">Property Details</th>
                  <th className="px-6 py-8">Category</th>
                  <th className="px-6 py-8">Valuation</th>
                  <th className="px-6 py-8 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {localProperties.map((property) => (
                  <tr key={property.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-6">
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-2xl">
                          <img src={property.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                        </div>
                        <div>
                          <p className="font-display font-bold text-lg">{property.title}</p>
                          <p className="text-xs text-gray-500 font-medium tracking-wide">{property.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 bg-brand-red/10 text-brand-red rounded-full ring-1 ring-brand-red/20">{property.type}</span>
                    </td>
                    <td className="px-6 py-6 font-mono font-bold text-sm text-white/80">
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(property.price)}
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex justify-end gap-3">
                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-gray-400 hover:text-white">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(property.id)}
                          className="p-3 bg-brand-red/5 hover:bg-brand-red/20 rounded-xl transition-all text-brand-red"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Property Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-dark-bg/90 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass rounded-[3rem] p-10 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-4xl font-display font-bold italic uppercase tracking-tighter">Add New <span className="text-transparent bg-clip-text bg-brand-gradient">Listing</span></h3>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-3 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Property Identity</label>
                    <input 
                      type="text" 
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="e.g. Skyline Penthouse" 
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Price Assessment (INR)</label>
                    <input 
                      type="number" 
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                      placeholder="e.g. 75000000" 
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Architecture Type</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-bold appearance-none"
                    >
                      <option className="bg-dark-bg">Villa</option>
                      <option className="bg-dark-bg">Apartment</option>
                      <option className="bg-dark-bg">Penthouse</option>
                      <option className="bg-dark-bg">Mansion</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Bedrooms</label>
                    <input 
                      type="number" 
                      required
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({...formData, bedrooms: Number(e.target.value)})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Bathrooms</label>
                    <input 
                      type="number" 
                      required
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({...formData, bathrooms: Number(e.target.value)})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Location Coordinates</label>
                  <input 
                    type="text" 
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g. Worli, Mumbai" 
                    className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Visual Asset URL</label>
                  <input 
                    type="text" 
                    required
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-mono text-[10px]"
                  />
                </div>

                <div className="pt-6 flex gap-6">
                  <Button type="button" variant="outline" className="flex-1 py-5" onClick={() => setShowAddModal(false)}>Discard</Button>
                  <Button type="submit" className="flex-1 py-5">Finalize Listing</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

