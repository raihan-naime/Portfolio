import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const defaultOptions = {
        reverse:        false,
        max:            25,
        perspective:    1000,
        scale:          1.02,
        speed:          1000,
        transition:     true,
        axis:           null,
        reset:          true,
        easing:         "cubic-bezier(.03,.98,.52,.99)",
    }

    const projects = [
        {
            title: 'City Guide',
            description: 'a social issue reporting platform where users can report and view issues in their city. Features include issue submission, upvoting, and comment sections.',
            tags: ['React', 'Firebase', 'Tailwind', 'Node.js', 'Express', 'tanstack-query', 'react-hook-form', 'axios', ],
            links: {
                live: 'https://cityguard-client.web.app/',
                client: 'https://github.com/raihan-naime/City-Guard-Client.git',
                server: 'https://github.com/raihan-naime/City-Guard-Server.git'
            },
            gradient: 'linear-gradient(135deg, #00f2ff 0%, #0078ff 100%)'
        },
        {
            title: 'KindPlate',
            description: 'A web platform that connects people willing to share food with those in need. Features request/donate functionality and secure Firebase authentication.',
            tags: ['React', 'Firebase', 'Tailwind', 'Node.js', 'Express' ],
            links: {
                live: 'https://kindplate-fe65e.firebaseapp.com/',
                client: 'https://github.com/raihan-naime/KindPlate-Client',
                server: 'https://github.com/raihan-naime/KindPlate-Server'
            },
            gradient: 'linear-gradient(135deg, #00f2ff 0%, #0078ff 100%)'
        },
        {
            title: 'Hero Apps',
            description: 'A platform to browse, search, and install useful applications with a modern UI. Includes install tracking via LocalStorage.',
            tags: ['React', 'MongoDB', 'Node.js', 'Express', 'Tailwind', 'axios'],
             links: {
                live: 'https://hero-apps-9510e.web.app/',
                client: 'https://github.com/raihan-naime/Hero-Apps-Client.git',
                server: 'https://github.com/raihan-naime/Hero-Apps-Server.git'
            },
            gradient: 'linear-gradient(135deg, #bc13fe 0%, #6a00ff 100%)'
        }
        
    ];

    return (
        <section id="projects" className="py-24 bg-bg-light">
             <div className="container mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl mb-4 font-bold">Featured <span className="text-gradient">Projects</span></h2>
                     <div className="w-16 h-1 bg-accent-blue mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <Tilt options={defaultOptions} key={index} className="h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="glass h-full rounded-3xl overflow-hidden flex flex-col group"
                            >
                                {/* Project Image Placeholder / Gradient area */}
                                <div 
                                    className="h-52 flex items-center justify-center relative"
                                    style={{ background: project.gradient }}
                                >
                                    {/* Overlay on hover could go here */}
                                    <h3 className="text-3xl font-extrabold text-white/20 select-none">{project.title}</h3>
                                </div>

                                <div className="p-8 flex-1 flex flex-col">
                                    <h3 className="text-2xl mb-4 font-bold">{project.title}</h3>
                                    <p className="mb-6 text-sm text-text-secondary leading-relaxed">{project.description}</p>
                                    
                                    <div className="flex gap-3 flex-wrap mb-8">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs px-3 py-1 bg-white/5 rounded-full text-accent-blue font-medium border border-white/5">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto flex justify-between items-center">
                                        <a href={project.links.live} className="flex items-center gap-2 text-sm font-semibold hover:text-accent-blue transition-colors interactive">
                                            Live Demo <FaExternalLinkAlt size={12} />
                                        </a>
                                        <div className="flex gap-4">
                                             <a href={project.links.client} className="flex items-center gap-1 text-sm text-text-secondary hover:text-white transition-colors interactive">
                                                <FaGithub /> Client
                                            </a>
                                             <a href={project.links.server} className="flex items-center gap-1 text-sm text-text-secondary hover:text-white transition-colors interactive">
                                                <FaGithub /> Server
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Tilt>
                    ))}
                </div>

             </div>
        </section>
    );
};

export default Projects;
