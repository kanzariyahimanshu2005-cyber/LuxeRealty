import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Button from '../components/Button';
import { CheckCircle2, Upload, Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SellProperty() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="pt-40 pb-20 px-6 max-w-xl mx-auto text-center space-y-8"
      >
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-brand-red/10 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-brand-red" />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-5xl font-display font-bold uppercase tracking-tighter italic">Listing <span className="text-transparent bg-clip-text bg-brand-gradient">Requested</span></h2>
          <p className="text-gray-500 font-medium leading-relaxed">
            Your property assessment request has been received. Our senior acquisition agent will conduct a preliminary digital valuation and contact you within 24 hours.
          </p>
        </div>
        <Link to="/">
          <Button variant="outline" className="mt-8 px-10">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Sanctuary
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-20 px-6 max-w-5xl mx-auto space-y-20 min-h-screen"
    >
      <div className="space-y-6 text-center max-w-2xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter italic">Divest <br /> <span className="text-transparent bg-clip-text bg-brand-gradient">Excellence</span></h1>
        <p className="text-gray-500 font-medium tracking-wide">
          Entrust your premium asset to the world's most discerning real estate network.
        </p>
      </div>
      
      <div className="glass p-8 md:p-16 rounded-[4rem] relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-glow opacity-5 pointer-events-none" />
        
        <form className="space-y-10 relative z-10" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Property Title</label>
              <input required type="text" placeholder="e.g. The Glass Pavilion" className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Target Appreciation (INR)</label>
              <input required type="number" placeholder="e.g. 500,000,000" className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm font-mono" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Global Location</label>
              <input required type="text" placeholder="City, Jurisdiction" className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Asset Class</label>
              <select className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm appearance-none cursor-pointer">
                <option value="villa">Bespoke Villa</option>
                <option value="penthouse">Sky Penthouse</option>
                <option value="mansion">Heritage Mansion</option>
                <option value="mansion">Private Estate</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Private Quarters (Beds)</label>
              <input required type="number" placeholder="e.g. 6" className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Architectural Brief</label>
            <textarea required placeholder="Outline the unique architectural pedigree and artisanal details..." className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm h-40 resize-none"></textarea>
          </div>

          <div className="p-10 border-2 border-dashed border-white/10 rounded-[2.5rem] text-center space-y-4 hover:border-brand-red/30 transition-all cursor-pointer group bg-white/2">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-gray-500 group-hover:text-brand-red transition-colors" />
            </div>
            <div>
              <div className="text-gray-400 font-display font-bold uppercase tracking-widest text-sm">Upload Visual Assets</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-2 font-bold">High-fidelity imagery is mandatory for elite placement</p>
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full py-6 text-sm">
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                  <Send className="w-4 h-4" />
                </motion.div>
                Verifying Credentials...
              </span>
            ) : (
              'Initiate Asset Listing'
            )}
          </Button>
        </form>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { title: "Digital Valuation", desc: "AI-driven market analysis coupled with human expertise." },
          { title: "Discreet Marketing", desc: "Targeted exposure to pre-qualified global HNIs." },
          { title: "Concierge Closing", desc: "Full legal facilitation and secure capital transfer." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="text-center space-y-4"
          >
            <div className="w-12 h-12 bg-brand-red/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-brand-red font-display font-bold">{i + 1}</span>
            </div>
            <h4 className="font-display font-bold text-xl tracking-tight uppercase italic">{item.title}</h4>
            <p className="text-gray-500 text-sm font-medium leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
