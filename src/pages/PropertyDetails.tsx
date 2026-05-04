import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { properties } from '../data/properties';
import Button from '../components/Button';
import ImageSlider from '../components/ImageSlider';
import { MapPin, Bed, Bath, Home as HomeIcon, Star, Share2, Twitter, Linkedin, Mail, Link as LinkIcon, Check, Play, CheckCircle2 } from 'lucide-react';

export default function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const property = properties.find(p => p.id === id);

  if (!property) return <div className="p-28 text-center text-5xl font-display font-bold">Property not found</div>;

  const galleryImages = property.images && property.images.length > 0 ? property.images : [property.image];

  const shareUrl = window.location.href;
  const shareTitle = `Elite Residence: ${property.title} | LuxeRealty`;
  
  const toggleVideo = () => setIsPlaying(!isPlaying);

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { 
      name: 'Twitter', 
      icon: <Twitter className="w-4 h-4" />, 
      action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`, '_blank')
    },
    { 
      name: 'LinkedIn', 
      icon: <Linkedin className="w-4 h-4" />, 
      action: () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')
    },
    { 
      name: 'Email', 
      icon: <Mail className="w-4 h-4" />, 
      action: () => window.location.href = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=Discover this exceptional property: ${encodeURIComponent(shareUrl)}`
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-5 gap-12">
        {/* Gallery Section */}
        <div className="lg:col-span-3 space-y-8">
          <div className="space-y-4">
            <ImageSlider images={galleryImages} />
            
            {property.videoUrl && (
              <div className="relative group">
                {!isPlaying ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative w-full aspect-video rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl"
                    onClick={toggleVideo}
                  >
                    <img 
                      src={property.image} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 blur-[2px] group-hover:blur-0" 
                      alt="Video Tour Preview" 
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-4 transition-colors group-hover:bg-black/20">
                      <div className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center shadow-2xl shadow-brand-red/50 animate-pulse">
                        <Play className="w-8 h-8 text-white fill-current ml-1" />
                      </div>
                      <p className="text-white font-display font-bold uppercase tracking-[0.3em] text-sm">Experience Video Tour</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="relative w-full aspect-video rounded-[2.5rem] overflow-hidden bg-black shadow-2xl">
                    <video 
                      src={property.videoUrl} 
                      className="w-full h-full" 
                      controls 
                      autoPlay 
                      onEnded={() => setIsPlaying(false)}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="glass rounded-[2.5rem] p-10 space-y-8">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <h1 className="text-5xl font-display font-bold tracking-tighter italic uppercase">{property.title}</h1>
                  <div className="relative">
                    <button 
                      onClick={() => setShowShare(!showShare)}
                      className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all active:scale-95"
                    >
                      <Share2 className="w-5 h-5 text-brand-red" />
                    </button>

                    <AnimatePresence>
                      {showShare && (
                        <>
                          <div className="fixed inset-0 z-30" onClick={() => setShowShare(false)} />
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="absolute left-0 mt-4 w-56 glass rounded-3xl p-3 z-40 border-brand-red/20 shadow-2xl overflow-hidden"
                          >
                            <div className="space-y-1">
                              {shareOptions.map((option) => (
                                <button
                                  key={option.name}
                                  onClick={() => {
                                    option.action();
                                    setShowShare(false);
                                  }}
                                  className="w-full flex items-center gap-3 p-3 hover:bg-brand-red/10 rounded-2xl transition-all text-xs font-display font-bold uppercase tracking-widest text-gray-300 hover:text-white"
                                >
                                  <span className="p-2 bg-white/5 rounded-lg group-hover:bg-brand-red/20">
                                    {option.icon}
                                  </span>
                                  {option.name}
                                </button>
                              ))}
                              <div className="h-px bg-white/5 my-2" />
                              <button
                                onClick={copyToClipboard}
                                className="w-full flex items-center gap-3 p-3 hover:bg-brand-red/10 rounded-2xl transition-all text-xs font-display font-bold uppercase tracking-widest text-gray-300 hover:text-white"
                              >
                                <span className="p-2 bg-white/5 rounded-lg">
                                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <LinkIcon className="w-4 h-4" />}
                                </span>
                                {copied ? 'Copied' : 'Copy Link'}
                              </button>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <p className="flex items-center gap-2 text-gray-500 font-medium tracking-wide">
                  <MapPin className="w-4 h-4 text-brand-red" />
                  {property.location}
                </p>
              </div>
              <div className="text-right">
                <p className="text-brand-red font-mono text-3xl font-bold tracking-tighter">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(property.price)}
                </p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Market Valuation</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 py-8 border-y border-white/5">
              <div className="flex flex-col items-center gap-2">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <Bed className="w-6 h-6 text-brand-red" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{property.bedrooms} Bed</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <Bath className="w-6 h-6 text-brand-red" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{property.bathrooms} Bath</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <HomeIcon className="w-6 h-6 text-brand-red" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{property.type}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold uppercase tracking-tight italic">Elite <span className="text-brand-red">Description</span></h3>
              <p className="text-gray-400 leading-relaxed font-medium">
                Experience unparalleled luxury in this stunning {property.title}. Located in the most prestigious sector of {property.location}, this exclusive residence masterfully blends avant-garde architecture with absolute comfort. Every detail has been meticulously curated to offer a lifestyle of distinction, featuring state-of-the-art automation, artisanal finishes, and breathtaking panoramic vistas.
              </p>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-10 overflow-hidden relative min-h-[400px]">
            <div className="absolute inset-0 bg-brand-glow opacity-10 pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center space-y-6">
              <MapPin className="w-12 h-12 text-brand-red animate-bounce" />
              <div>
                <h4 className="text-2xl font-display font-bold uppercase tracking-widest">Global Positioning</h4>
                <p className="text-gray-500 text-sm font-medium tracking-wide">Interactive digital twin mapping coming soon.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass rounded-[2.5rem] p-10 border-brand-red/20 shadow-brand-red/10 animate-glow sticky top-32">
            <div className="flex items-center gap-3 mb-8">
              <Star className="w-6 h-6 text-brand-red fill-current" />
              <h3 className="text-2xl font-display font-bold uppercase tracking-widest italic">Acquire <span className="text-brand-red">Access</span></h3>
            </div>
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmitForm} 
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Your Identity</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Full Legal Name" 
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Contact Channel</label>
                    <input 
                      required
                      type="email" 
                      placeholder="Private Email Address" 
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] ml-1 font-bold">Message Subject</label>
                    <textarea 
                      required
                      placeholder="I am interested in exploring this residence..." 
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 outline-none focus:border-brand-red/50 focus:bg-white/10 transition-all font-medium h-40 resize-none"
                    ></textarea>
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full py-5 text-sm">
                    {isSubmitting ? 'Processing...' : 'Initiate Private Consultation'}
                  </Button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                >
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-white uppercase tracking-tighter">Inquiry Sent</h4>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed">
                    Marcus Sterling has received your request and will reach out shortly.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)} className="mt-4 text-[10px]">Send Another</Button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-10 pt-8 border-t border-white/5 space-y-8">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-brand-gradient rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" 
                    className="relative w-24 h-24 rounded-full object-cover border-2 border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700" 
                    alt="Listing Agent" 
                  />
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-4 border-dark-bg rounded-full" />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-white mb-1">Marcus Sterling</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Senior Portfolio Manager</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-red/30 transition-colors cursor-pointer group">
                  <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mb-1">Direct Dial</p>
                  <p className="text-sm font-mono font-bold group-hover:text-brand-red transition-colors">+91 98765 43210</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-red/30 transition-colors cursor-pointer group">
                  <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mb-1">Secure Email</p>
                  <p className="text-sm font-mono font-bold group-hover:text-brand-red transition-colors">m.sterling@luxerealty.com</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Concierge Status</p>
                    <p className="text-xs font-bold text-white">Elite Priority</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Live Response</p>
                  <p className="text-xs font-bold text-green-500">Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
