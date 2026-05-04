import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { Trash2, CheckCircle2, Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Inquiry() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      clearCart();
    }, 1500);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="pt-40 pb-20 px-6 max-w-xl mx-auto text-center space-y-8"
      >
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-5xl font-display font-bold uppercase tracking-tighter italic">Inquiry <span className="text-transparent bg-clip-text bg-brand-gradient">Received</span></h2>
          <p className="text-gray-500 font-medium leading-relaxed">
            Your request for information has been prioritized. A senior portfolio manager will contact you within 4 business hours to discuss your acquisitions.
          </p>
        </div>
        <Link to="/listings">
          <Button variant="outline" className="mt-8 px-10">
            <ArrowLeft className="w-4 h-4 mr-2" /> Return to Listings
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen"
    >
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Cart Items */}
        <div className="flex-1 space-y-10">
          <div>
            <h1 className="text-5xl font-display font-bold uppercase tracking-tighter italic mb-4">Portfolio <span className="text-transparent bg-clip-text bg-brand-gradient">Inquiry</span></h1>
            <p className="text-gray-500 font-medium">Review your curated selection for private acquisition.</p>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout text-gray-100">
              {cart.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass p-20 rounded-[3rem] text-center space-y-4"
                >
                  <p className="text-xl font-display text-gray-400">Your inquiry list is vacant.</p>
                  <Link to="/listings">
                    <Button variant="outline">Browse Masterpieces</Button>
                  </Link>
                </motion.div>
              ) : (
                cart.map(property => (
                  <motion.div 
                    key={property.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="glass p-6 rounded-[2rem] flex items-center gap-6 group hover:border-brand-red/20 transition-all"
                  >
                    <div className="relative h-24 w-32 rounded-2xl overflow-hidden shrink-0">
                      <img src={property.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-display font-bold tracking-tight">{property.title}</h3>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{property.location}</p>
                    </div>
                    <div className="text-right flex flex-col items-end gap-2">
                      <p className="text-brand-red font-mono font-bold">
                        {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(property.price)}
                      </p>
                      <button 
                        onClick={() => removeFromCart(property.id)}
                        className="p-2 text-gray-500 hover:text-brand-red transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="w-full lg:w-[400px]">
          <div className="glass p-10 rounded-[3rem] sticky top-32 space-y-8 border-brand-red/20">
            <div>
              <h3 className="text-2xl font-display font-bold uppercase tracking-widest italic mb-2">Request <span className="text-brand-red">Contact</span></h3>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">Secure communication channel</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <input 
                  required
                  type="text" 
                  placeholder="Full Legal Name" 
                  className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" 
                />
              </div>
              <div className="space-y-2">
                <input 
                  required
                  type="email" 
                  placeholder="Private Email Address" 
                  className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" 
                />
              </div>
              <div className="space-y-2">
                <input 
                  type="tel" 
                  placeholder="Phone (Optional)" 
                  className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" 
                />
              </div>
              <div className="space-y-2">
                <textarea 
                  placeholder="Additional acquisition brief..." 
                  className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm h-32 resize-none"
                ></textarea>
              </div>
              
              <Button 
                type="submit" 
                disabled={cart.length === 0 || isSubmitting} 
                className="w-full py-5 text-sm"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Send className="w-4 h-4" />
                    </motion.div>
                    Processing...
                  </span>
                ) : (
                  'Submit Portfolio Inquiry'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
