import { motion } from 'framer-motion';
import { FaCode, FaServer, FaPaintBrush, FaMobileAlt, FaRocket, FaBug } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      title: 'Frontend Development',
      description: 'Building responsive, high-performance user interfaces using React, Next.js, and Tailwind CSS.',
      icon: <FaCode />,
      color: 'text-accent-blue',
      border: 'hover:border-accent-blue'
    },
    {
      title: 'Backend Development',
      description: 'Creating robust server-side applications and APIs with Node.js, Express, and MongoDB.',
      icon: <FaServer />,
      color: 'text-accent-violet',
       border: 'hover:border-accent-violet'
    },
    {
      title: 'UI/UX Implementation',
      description: 'Translating designs into pixel-perfect, interactive code with smooth animations.',
      icon: <FaPaintBrush />,
      color: 'text-pink-500',
       border: 'hover:border-pink-500'
    },
    {
      title: 'Responsive Design',
      description: 'Ensuring your website looks amazing on all devices, from mobile phones to desktops.',
      icon: <FaMobileAlt />,
      color: 'text-green-400',
       border: 'hover:border-green-400'
    },
    {
      title: 'Performance Optimization',
      description: 'Optimizing application speed and efficiency for better SEO and user experience.',
      icon: <FaRocket />,
      color: 'text-yellow-400',
       border: 'hover:border-yellow-400'
    },
    {
      title: 'Bug Fixing & Maintenance',
      description: 'Debugging existing applications and providing ongoing maintenance support.',
      icon: <FaBug />,
      color: 'text-red-400',
       border: 'hover:border-red-400'
    }
  ];

  return (
    <section id="services" className="py-24 bg-bg-light relative overflow-hidden">
      <div className="container mx-auto px-5 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
        >
            <h2 className="text-4xl mb-4 font-bold">My <span className="text-gradient">Services</span></h2>
             <div className="w-16 h-1 bg-accent-blue mx-auto rounded-full"></div>
             <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
               I offer a wide range of web development services to help you build your digital presence.
             </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className={`glass p-8 rounded-2xl border border-white/5 transition-all duration-300 group ${service.border}`}
            >
              <div className={`text-4xl mb-6 ${service.color} p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-text-secondary leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
