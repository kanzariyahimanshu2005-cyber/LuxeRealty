import { motion } from 'motion/react';

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect personal information that you provide to us when you express an interest in obtaining information about us or our products and services, such as your name, email address, phone number, and property preferences."
    },
    {
      title: "2. How We Use Your Information",
      content: "We use the information we collect to facilitate the buying and selling process, respond to your inquiries, send you property updates, and improve our website's user experience through analytics."
    },
    {
      title: "3. Information Sharing",
      content: "We do not sell your personal information. We may share data with trusted partners (like legal advisors or banks) only as necessary to complete your real estate transactions."
    },
    {
      title: "4. Data Security",
      content: "We implement robust security measures to protect your personal data. However, please note that no method of transmission over the internet is 100% secure."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pt-32 pb-20 px-6 max-w-4xl mx-auto"
    >
      <h1 className="text-5xl font-display font-bold mb-4">Privacy <span className="text-red-600">Policy</span></h1>
      <p className="text-gray-500 mb-12">Last updated: May 4, 2026</p>

      <div className="space-y-12">
        {sections.map((section, index) => (
          <section key={index} className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">{section.title}</h2>
            <p className="text-gray-400 leading-relaxed">{section.content}</p>
          </section>
        ))}
      </div>

      <div className="mt-16 p-8 bg-[#121212] rounded-3xl border border-gray-800">
        <h3 className="text-xl font-bold mb-2">Contact Us</h3>
        <p className="text-gray-400">If you have any questions about this Privacy Policy, please contact us at privacy@luxerealty.com.</p>
      </div>
    </motion.div>
  );
}
