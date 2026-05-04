import { motion } from 'motion/react';

export default function TermsOfService() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing or using the LuxeRealty website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services."
    },
    {
      title: "2. Real Estate Listings",
      content: "Property listings are for informational purposes. While we strive for accuracy, LuxeRealty does not warrant that property descriptions, pricing, or availability are error-free or current."
    },
    {
      title: "3. User Responsibilities",
      content: "You agree to use our website only for lawful purposes. You are responsible for maintaining the confidentiality of any inquiry information and for all activities that occur under your session."
    },
    {
      title: "4. Intellectual Property",
      content: "All content, including images, designs, and text on this site, is the property of LuxeRealty and protected by international copyright laws. Unauthorized use is strictly prohibited."
    },
    {
      title: "5. Limitation of Liability",
      content: "LuxeRealty shall not be liable for any direct, indirect, or incidental damages resulting from the use or inability to use our services or for the cost of procurement of substitute goods/services."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pt-32 pb-20 px-6 max-w-4xl mx-auto"
    >
      <h1 className="text-5xl font-display font-bold mb-4">Terms of <span className="text-red-600">Service</span></h1>
      <p className="text-gray-500 mb-12">Last updated: May 4, 2026</p>

      <div className="space-y-12">
        {sections.map((section, index) => (
          <section key={index} className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">{section.title}</h2>
            <p className="text-gray-400 leading-relaxed">{section.content}</p>
          </section>
        ))}
      </div>
    </motion.div>
  );
}
