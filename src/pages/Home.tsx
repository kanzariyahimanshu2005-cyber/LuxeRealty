import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubscribed(true);
    }, 1200);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="relative"
    >
      <div className="relative h-screen flex items-center justify-center text-center p-6 overflow-hidden">
        {/* Atmospheric Overlays */}
        <div className="absolute inset-0 bg-linear-to-b from-dark-bg/60 via-dark-bg/40 to-dark-bg z-10" />
        <div className="absolute inset-0 bg-brand-glow mix-blend-overlay z-10 opacity-60" />
        
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600"
          alt="Luxury Villa"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 space-y-8 max-w-5xl">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-7xl md:text-9xl font-display font-bold leading-[0.85] tracking-tighter uppercase italic">
              Elite <br />
              <span className="text-transparent bg-clip-text bg-brand-gradient">Residences</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto font-sans tracking-wide"
          >
            Curating the world's most exceptional properties for the discerning individual.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center pt-4"
          >
            <Link to="/listings">
              <Button className="w-full sm:w-auto px-12">Buy Property</Button>
            </Link>
            <Link to="/sell">
              <Button variant="outline" className="w-full sm:w-auto px-12">Sell Property</Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Featured Testimonials */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl font-display font-bold uppercase tracking-tighter italic">Client <span className="text-transparent bg-clip-text bg-brand-gradient">Whispers</span></h2>
          <p className="text-gray-500 font-medium tracking-wide">Elite experiences shared by our most discerning clients.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Alexandra Sterling",
              role: "CEO, Tech Horizon",
              text: "LuxeRealty didn't just find me a house; they found me a sanctuary that defines my success.",
              avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
            },
            {
              name: "Julian Vanderbilt",
              role: "Art Curator",
              text: "The architectural depth of the properties they curate is simply unmatched in today's market.",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
            },
            {
              name: "Elena Rossi",
              role: "Fashion Designer",
              text: "Discretion and detail are their hallmarks. My acquisition was as seamless as it was private.",
              avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
            }
          ].map((testimonial, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-10 rounded-[2.5rem] space-y-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 text-6xl text-brand-red/5 font-serif group-hover:text-brand-red/10 transition-colors">"</div>
              <p className="text-gray-400 italic leading-relaxed relative z-10 font-medium">
                {testimonial.text}
              </p>
              <div className="flex items-center gap-4">
                <img src={testimonial.avatar} className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="" />
                <div>
                  <h4 className="font-display font-bold text-sm tracking-wide">{testimonial.name}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter / Exclusive Access */}
      <section className="pb-32 px-6 max-w-7xl mx-auto">
        <div className="glass rounded-[4rem] p-16 relative overflow-hidden text-center space-y-8 border-brand-red/20">
          <div className="absolute inset-0 bg-brand-glow opacity-20 pointer-events-none" />
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase italic">
            Acquire <br /> <span className="text-transparent bg-clip-text bg-brand-gradient">Priority Access</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-medium tracking-wide">
            Be the first to secure off-market listings and exclusive investment opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto pt-4 relative z-10">
            {!subscribed ? (
              <>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Private Email Address" 
                  className="flex-1 bg-white/5 border border-white/5 rounded-full px-8 py-4 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium"
                />
                <Button 
                  onClick={handleSubscribe} 
                  disabled={!email || isSubmitting}
                  className="px-10"
                >
                  {isSubmitting ? 'Securing...' : 'Subscribe'}
                </Button>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full flex items-center justify-center gap-2 text-green-500 font-display font-bold uppercase tracking-widest bg-green-500/10 py-4 rounded-full border border-green-500/20"
              >
                <CheckCircle2 className="w-5 h-5" /> Access Granted
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
