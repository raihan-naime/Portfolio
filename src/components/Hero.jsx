import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Button from "./Button";
import { FaDownload } from "react-icons/fa";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 }, // Changed to X axis for left side
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9],
      },
    },
  };

  const imageVariants = {
    hidden: { x: 50, opacity: 0, scale: 0.8 },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.6, 0.05, 0.01, 0.9],
        delay: 0.5,
      },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden pt-20 pb-10"
    >
      {/* Background Shapes */}
      <motion.div
        animate={{
          y: [0, -50, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[5%] w-[300px] h-[300px] rounded-full blur-[60px] z-0 opacity-40 md:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(0,242,255,0.15) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      <motion.div
        animate={{
          y: [0, 50, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full blur-[60px] z-0 opacity-40 md:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(188,19,254,0.15) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      <div className="container mx-auto px-5 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center md:text-left order-2 md:order-1"
          >
            <motion.h3
              variants={itemVariants}
              className="text-xl md:text-2xl text-accent-blue mb-5 font-medium inline-block bg-accent-blue/10 px-4 py-2 rounded-full border border-accent-blue/20"
            >
              Hello, I am
            </motion.h3>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl mb-5 leading-tight font-extrabold tracking-tight"
            >
              Raihan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                Naime
              </span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl lg:text-4xl mb-8 text-text-secondary font-bold h-[60px] md:h-auto"
            >
              I am a{" "}
              <span className="text-gradient">
                <Typewriter
                  words={[
                    "Junior MERN Developer",
                    "React Specialist",
                    "UI/UX Enthusiast",
                  ]}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-text-secondary max-w-[600px] mb-12 mx-auto md:mx-0 leading-relaxed"
            >
              Building scalable, clean & user-focused web experiences with
              modern technologies. Driven by creativity and code.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex gap-5 flex-wrap justify-center md:justify-start"
            >
              <Button
                onClick={() =>
                  document
                    .getElementById("contact")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                <a className=" py-2 px-3" href="#contact">Hire Me</a>
              </Button>
              <Button
                variant="outline"
                href="#projects"
                // onClick={() => window.open("projects", "_blank")}
              >
                <a className=" py-2 px-5" href="#projects"> Resume</a>
                 
                  {/* <FaDownload className="ml-2" /> */}
              </Button>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="order-1 md:order-2 flex justify-center md:justify-end relative"
          >
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
              {/* Animated Border/Glow */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-accent-blue/30 w-full h-full scale-105"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-accent-violet/30 w-full h-full scale-110"
              />

              {/* Image Container */}
              <div className="relative w-full h-full  overflow-hidden  border-white/5   z-10">
                <img
                  src="https://i.ibb.co/yck9cQbz/updated-profile-removebg-preview.png"
                  alt="Raihan Naime"
                  className="w-full h-full rounded-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://drive.google.com/file/d/1Dwb0U7q9Wk8xf_AFibSXnbbTju9nxaGq/view?usp=sharing";
                  }}
                />
              </div>

              {/* Checkmark Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5, type: "spring" }}
                className="absolute bottom-10 right-0 md:right-10 glass px-4 py-2 flex items-center gap-2 z-20 border-accent-blue/30 bg-bg-dark/80 backdrop-blur-xl"
              >
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm font-semibold">
                  Available for work
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-[2px] uppercase text-text-secondary">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-accent-blue to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
