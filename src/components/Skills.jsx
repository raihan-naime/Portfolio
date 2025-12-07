import { motion } from 'framer-motion';

const Skills = () => {
  const skills = {
    Frontend: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'JavaScript', level: 90 },
    ],
    Backend: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Firebase', level: 75 },
    ],
    SoftSkills: ['Quick Learner', 'Team Player', 'Time Management', 'Problem Solving']
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-5">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
        >
            <h2 className="text-4xl mb-4 font-bold">My <span className="text-gradient">Skills</span></h2>
             <div className="w-16 h-1 bg-accent-violet mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Frontend Column */}
          <div className="glass p-10 rounded-3xl">
            <h3 className="mb-8 text-center text-accent-blue text-2xl font-bold">Frontend</h3>
            <div className="flex flex-col gap-6">
              {skills.Frontend.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-text-secondary">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-accent-blue rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Column */}
           <div className="glass p-10 rounded-3xl">
            <h3 className="mb-8 text-center text-accent-violet text-2xl font-bold">Backend</h3>
            <div className="flex flex-col gap-6">
              {skills.Backend.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-text-secondary">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-accent-violet rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Skills Badges */}
        <div className="mt-16 flex flex-wrap gap-5 justify-center">
            {skills.SoftSkills.map((skill, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1, borderColor: '#00f2ff' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass px-6 py-3 rounded-full cursor-default border border-transparent hover:border-accent-blue transition-colors duration-300"
                >
                    {skill}
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
