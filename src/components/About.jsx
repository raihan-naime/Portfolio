import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaMobileAlt } from 'react-icons/fa';

const About = () => {
    // const cardVariants = {
    //     hidden: { opacity: 0, y: 30 },
    //     visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    // };

    const stats = [
        { label: 'Fresher', value: 'Learner' },
        { label: 'Projects', value: '10+' },
        { label: 'Fresher', value: 'No Clients' },
    ];

    return (
        <section id="about" className="py-24 bg-bg-light relative">
            <div className="container mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl mb-4 font-bold">About <span className="text-gradient">Me</span></h2>
                    <div className="w-16 h-1 bg-accent-blue mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Image/Graphic */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative w-full h-[400px] rounded-2xl overflow-hidden z-20 shadow-[0_20px_40px_rgba(0,0,0,0.3)] neon-glow bg-[url('https://via.placeholder.com/400x500/1a1a2e/00f2ff?text=Developer+Image')] bg-cover bg-center">
                           <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/20 to-accent-violet/20"></div>
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -top-5 -left-5 w-full h-full border-2 border-accent-violet rounded-2xl z-10"></div>
                    </motion.div>

                    {/* Right Column - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-2xl mb-5 text-accent-blue font-bold">
                            Junior MERN Stack Developer
                        </h3>
                        <p className="mb-5 text-lg text-text-secondary">
                            I am a focused MERN Stack developer skilled in building clean, scalable web apps, with strengths in React, Next.js, Node.js, and teamwork. Seeking a role to contribute to user-focused projects and grow as a full-stack professional.
                        </p>
                         <p className="mb-8 text-lg text-text-secondary">
                            My passion lies in solving complex problems and creating intuitive UI/UX experiences. I constantly learn new technologies to stay up-to-date with the latest trends in web development.
                        </p>

                        <div className="grid grid-cols-3 gap-5 mb-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="glass p-4 text-center">
                                    <h4 className="text-2xl text-accent-violet font-bold mb-1">{stat.value}</h4>
                                    <span className="text-sm text-text-secondary">{stat.label}</span>
                                </div>
                            ))}
                        </div>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <li className="flex items-center gap-3">
                                 <FaCode className="text-accent-blue" /> Clean Code
                            </li>
                             <li className="flex items-center gap-3">
                                 <FaServer className="text-accent-blue" /> Scalable Backend
                            </li>
                             <li className="flex items-center gap-3">
                                 <FaDatabase className="text-accent-blue" /> Efficient Database
                            </li>
                             <li className="flex items-center gap-3">
                                 <FaMobileAlt className="text-accent-blue" /> Responsive Design
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
