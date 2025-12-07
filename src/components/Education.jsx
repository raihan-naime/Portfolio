import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
    return (
        <section id="education" className="py-24 relative">
             <div className="container mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl mb-4 font-bold">Education & <span className="text-gradient">Experience</span></h2>
                     <div className="w-16 h-1 bg-accent-violet mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-[800px] mx-auto relative">
                    {/* Line */}
                    <div className="absolute left-0 lg:left-0 top-0 h-full w-[2px] bg-gradient-to-b from-accent-blue to-accent-violet ml-5 md:ml-0 md:left-[21px]"></div>

                    <div className="flex flex-col gap-12">
                        
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="relative pl-16 md:pl-20"
                        >
                            <div className="absolute left-0 md:left-0 top-0 w-[42px] h-[42px] bg-bg-dark border-2 border-accent-blue rounded-full flex items-center justify-center z-10">
                                <FaGraduationCap className="text-accent-blue" />
                            </div>
                            
                            <div className="glass p-8 rounded-2xl relative group">
                                <div className="absolute inset-0 bg-accent-blue/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <span className="inline-block px-4 py-1.5 bg-accent-blue/10 text-accent-blue rounded-full text-sm font-semibold mb-4 border border-accent-blue/20">
                                    2018 - 2022
                                </span>
                                <h3 className="text-2xl font-bold mb-2">Mohipur Hazi Mohsin Govt. College</h3>
                                <p className="text-text-main font-medium mb-2">Honours</p>
                                <p className="text-sm text-text-secondary">CGPA: 2.76/4</p>
                            </div>
                        </motion.div>

                        {/* Additional Item for Self Learning */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="relative pl-16 md:pl-20"
                        >
                            <div className="absolute left-0 md:left-0 top-0 w-[42px] h-[42px] bg-bg-dark border-2 border-accent-violet rounded-full flex items-center justify-center z-10">
                                <FaGraduationCap className="text-accent-violet" />
                            </div>
                            
                            <div className="glass p-8 rounded-2xl relative group">
                                <div className="absolute inset-0 bg-accent-violet/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <span className="inline-block px-4 py-1.5 bg-accent-violet/10 text-accent-violet rounded-full text-sm font-semibold mb-4 border border-accent-violet/20">
                                    Ongoing
                                </span>
                                <h3 className="text-2xl font-bold mb-2">Self-learning</h3>
                                <p className="text-text-main font-medium mb-2">MERN Stack Development</p>
                                <p className="text-sm text-text-secondary">Online coding practice, building projects, and learning new technologies.</p>
                            </div>
                        </motion.div>

                    </div>
                </div>
             </div>
        </section>
    );
};

export default Education;
