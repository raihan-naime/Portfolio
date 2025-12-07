import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import Button from './Button';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-bg-light">
            <div className="container mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl mb-4 font-bold">Contact <span className="text-gradient">Me</span></h2>
                    <div className="w-16 h-1 bg-accent-blue mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    
                    {/* Contact Info */}
                    <div className="flex flex-col gap-8">
                        <h3 className="text-3xl font-bold mb-2">Let's work together!</h3>
                        <p className="mb-4 text-text-secondary text-lg">I'm currently available for freelance work or full-time positions. If you have a project that needs some creative touch, let's discuss it!</p>
                        
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-accent-blue text-xl">
                                <FaPhoneAlt />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold mb-1">Phone</h4>
                                <p className="text-text-secondary">+880 1939789770</p>
                            </div>
                        </div>

                         <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-accent-violet text-xl">
                                <FaEnvelope />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold mb-1">Email</h4>
                                <p className="text-text-secondary">imraihan.naim@gmail.com</p>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-5">
                            <a href="https://github.com/raihan-naime" target="_blank" rel="noopener noreferrer" 
                               className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl hover:bg-accent-blue hover:text-bg-dark transition-all duration-300 interactive"
                            >
                                <FaGithub />
                            </a>
                             <a href="https://linkedin.com/in/raihan-naime" target="_blank" rel="noopener noreferrer"
                               className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl hover:bg-accent-blue hover:text-bg-dark transition-all duration-300 interactive"
                            >
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="glass p-10 rounded-3xl flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row gap-6">
                             <input type="text" placeholder="Your Name" 
                                className="flex-1 p-4 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-blue transition-colors interactive"
                             />
                              <input type="email" placeholder="Your Email" 
                                className="flex-1 p-4 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-blue transition-colors interactive"
                             />
                        </div>
                         <input type="text" placeholder="Subject" 
                                className="w-full p-4 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-blue transition-colors interactive"
                         />
                         <textarea placeholder="Message" rows="5" 
                                className="w-full p-4 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-blue transition-colors resize-none interactive"
                         ></textarea>
                        
                        <div className="mt-2">
                             <Button>Send Message</Button>
                        </div>
                    </form>

                </div>
            </div>
            
            {/* Footer */}
            <div className="text-center mt-24 py-6 border-t border-white/5 text-text-secondary text-sm">
                <p>&copy; 2025 Raihan Naime. All rights reserved.</p>
            </div>
        </section>
    );
};

export default Contact;
