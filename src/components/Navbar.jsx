import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-4 bg-bg-dark/80 backdrop-blur-md border-b border-white/5' 
          : 'py-8 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-5 flex justify-between items-center">
        <a href="#" className="text-2xl font-extrabold flex items-center gap-1 interactive group">
          R<span className="text-accent-blue group-hover:text-accent-violet transition-colors">N</span>
        </a>

        <ul className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-sm font-medium text-text-secondary hover:text-accent-blue transition-colors interactive"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-5">
          <a 
            href="https://github.com/raihan-naime" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xl hover:text-accent-blue transition-colors interactive"
          >
             <FaGithub />
          </a>
          <a 
            href="https://linkedin.com/in/raihan-naime" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xl hover:text-accent-blue transition-colors interactive"
          >
             <FaLinkedin />
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
