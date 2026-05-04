import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      id: "1",
      title: "The Rise of Vertical Forests in Mumbai Architecture",
      excerpt: "Exploring how sustainable luxury is reshaping the skyline of India's commercial capital.",
      date: "May 2, 2026",
      author: "Marcus Aurelius",
      image: "https://images.unsplash.com/photo-1545324418-f1d3ac1ef739?auto=format&fit=crop&q=80&w=800",
      tag: "Trends"
    },
    {
      id: "2",
      title: "Investment Outlook: Waterfront Properties vs. Hillside Villas",
      excerpt: "A deep dive into the valuation appreciation of different luxury segments over the last decade.",
      date: "April 28, 2026",
      author: "Sarah Sterling",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
      tag: "Insights"
    },
    {
      id: "3",
      title: "Smart Homes: The New Essential for Modern Mansions",
      excerpt: "From AI-driven climate control to quantum security systems—what high-net-worth buyers expect today.",
      date: "April 20, 2026",
      author: "David Chen",
      image: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&q=80&w=800",
      tag: "Technology"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-20 space-y-6">
        <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter italic">Luxe <span className="text-transparent bg-clip-text bg-brand-gradient">Journal</span></h1>
        <p className="text-gray-500 max-w-xl mx-auto font-medium tracking-wide">Expert perspectives on the world of elite real estate and architecture.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post, i) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-[2rem] aspect-[4/3] mb-6 shadow-2xl">
              <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0" alt="" />
              <div className="absolute top-4 right-4 bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                {post.tag}
              </div>
            </div>
            <div className="space-y-4 px-4">
              <div className="flex items-center gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
              </div>
              <h3 className="text-2xl font-display font-bold leading-tight group-hover:text-brand-red transition-colors">{post.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                {post.excerpt}
              </p>
              <div className="pt-2 text-brand-red font-bold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                Read Full Entry <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
