import { motion } from 'motion/react';

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-28 pb-10 px-6 max-w-4xl mx-auto space-y-10">
      <h2 className="text-5xl font-display font-bold">About LuxeRealty</h2>
      <div className="bg-[#121212] p-8 rounded-3xl border border-gray-800 space-y-4">
        <h3 className="text-2xl font-display font-semibold">Our Mission</h3>
        <p className="text-gray-400">
          At LuxeRealty, our mission is to redefine luxury living by connecting our clients with exceptional properties that reflect their lifestyle and aspirations. We combine local expertise with a global perspective to deliver unparalleled real estate experiences.
        </p>
      </div>
      <div className="space-y-6">
        <h3 className="text-3xl font-display font-semibold">Our Team</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { name: 'Sarah Johnson', role: 'Founder & CEO' },
            { name: 'Michael Chen', role: 'Head of Listings' },
          ].map((member) => (
            <div key={member.name} className="bg-[#121212] p-6 rounded-3xl border border-gray-800">
              <h4 className="font-display font-bold text-lg">{member.name}</h4>
              <p className="text-red-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-12 pt-10">
        <h3 className="text-3xl font-display font-bold uppercase tracking-tighter italic">Common <span className="text-transparent bg-clip-text bg-brand-gradient">Inquiries</span></h3>
        <div className="space-y-4">
          {[
            { q: "How do I list my property?", a: "Navigate to the 'Sell' section and submit your property details. Our senior acquisition agent will contact you within 24 hours for a private consultation." },
            { q: "Are your listings exclusively off-market?", a: "We maintain a curated selection of both public luxury listings and a strictly confidential off-market portfolio accessible only to verified members." },
            { q: "Do you handle international transactions?", a: "Yes, our legal department specializes in cross-border acquisitions and can facilitate seamless transactions for global investors." },
            { q: "What is your commission structure?", a: "We operate on a performance-based fee starting from 2%, which includes high-end visual marketing, global exposure, and full legal support." }
          ].map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-[2rem] border-white/5"
            >
              <h4 className="font-display font-bold text-lg mb-4 text-white/90">Q: {faq.q}</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">A: {faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
