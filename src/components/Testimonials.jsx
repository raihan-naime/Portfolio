import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'John Doe',
      role: 'CEO at TechCorp',
      content: 'Raihan is an exceptional developer. He delivered our project on time and exceeded our expectations with the quality of his code.',
      image: 'https://via.placeholder.com/100x100/1a1a2e/00f2ff?text=JD'
    },
    {
      name: 'Jane Smith',
      role: 'Project Manager',
      content: 'Working with Raihan was a pleasure. His communication skills and attention to detail are top-notch. Highly recommended!',
      image: 'https://via.placeholder.com/100x100/1a1a2e/bc13fe?text=JS'
    },
    {
      name: 'Michael Johnson',
      role: 'Startup Founder',
      content: 'I was impressed by Raihan\'s ability to solve complex problems quickly. He turned my vision into a reality effortlessly.',
      image: 'https://via.placeholder.com/100x100/1a1a2e/ffffff?text=MJ'
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative">
       <div className="container mx-auto px-5">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
        >
            <h2 className="text-4xl mb-4 font-bold">Client <span className="text-gradient">Testimonials</span></h2>
             <div className="w-16 h-1 bg-accent-violet mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    className="glass p-8 rounded-3xl relative border border-white/5 hover:border-accent-violet/30 transition-colors duration-300"
                >
                    <div className="absolute top-8 right-8 text-4xl text-white/5">
                        <FaQuoteLeft />
                    </div>
                    
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-accent-blue">
                             <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg">{item.name}</h4>
                            <p className="text-sm text-text-secondary">{item.role}</p>
                        </div>
                    </div>
                    
                    <p className="text-text-secondary italic leading-relaxed">
                        "{item.content}"
                    </p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
