import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Button from '../components/Button';
import { Mail, Phone, MapPin, CheckCircle2, Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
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
          <div className="w-24 h-24 bg-brand-red/10 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-brand-red" />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-5xl font-display font-bold uppercase tracking-tighter italic">Message <span className="text-transparent bg-clip-text bg-brand-gradient">Relayed</span></h2>
          <p className="text-gray-500 font-medium leading-relaxed">
            Your inquiry has reached our global headquarters. A dedicated consultant will review your message and respond through your preferred channel within 12 hours.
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
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-20 min-h-screen"
    >
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter italic">Get In <br /> <span className="text-transparent bg-clip-text bg-brand-gradient">Touch</span></h1>
        <p className="text-gray-500 font-medium tracking-wide">Direct access to our global advisory network.</p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div className="glass p-10 rounded-[3rem] space-y-8">
            <h3 className="text-3xl font-display font-bold uppercase tracking-tight italic">Global <span className="text-brand-red">Headquarters</span></h3>
            <p className="text-gray-500 font-medium leading-relaxed">Our multi-lingual advisory team is available for private consultations across all time zones.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-brand-red/10 transition-colors">
                  <Phone className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Priority Line</p>
                  <p className="font-mono font-bold text-white">+91 99999 99999</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-brand-red/10 transition-colors">
                  <Mail className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Internal Mail</p>
                  <p className="font-mono font-bold text-white">concierge@luxerealty.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-brand-red/10 transition-colors">
                  <MapPin className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Diplomatic Enclave</p>
                  <p className="font-mono font-bold text-white">Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-[3rem] border-dashed border-white/10 opacity-50">
            <h4 className="text-xs font-display font-bold uppercase tracking-[0.3em] mb-4 text-gray-500 text-center">Operational Windows</h4>
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <span>Mon — Fri</span>
              <span>24 Hours</span>
            </div>
            <div className="h-px bg-white/5 my-4" />
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <span>Sat — Sun</span>
              <span>10:00 — 18:00 IST</span>
            </div>
          </div>
        </div>
        
        <div className="glass p-10 md:p-16 rounded-[4rem] border-brand-red/20 shadow-brand-red/5">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Your Identity</label>
              <input required type="text" placeholder="Full Legal Name" className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Contact Channel</label>
              <input required type="email" placeholder="Private Email Address" className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Communication Brief</label>
              <textarea required placeholder="Outline the nature of your inquiry with as much detail as required..." className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium text-sm h-48 resize-none"></textarea>
            </div>
            <Button type="submit" disabled={isSubmitting} className="w-full py-6 text-sm">
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Send className="w-4 h-4" />
                  </motion.div>
                  Transmitting...
                </span>
              ) : (
                'Send Message'
              )}
            </Button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
