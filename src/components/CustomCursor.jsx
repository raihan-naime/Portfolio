import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    window.addEventListener('mousemove', updateMousePosition);

    // Initial check for interactive elements
    const addListeners = () => {
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .interactive');
        interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
        });
    }
    
    addListeners();

    // Re-add listeners if DOM changes (simple MutationObserver could be better but this works for now)
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      observer.disconnect();
      const interactiveElements = document.querySelectorAll('a, button, input, textarea, .interactive');
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
    };
  }, [isVisible]);

  // If mouse hasn't moved yet or left the window, maybe hide it. 
  // For now, only show if we have coordinates.

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-accent-blue rounded-full pointer-events-none z-[9999] mix-blend-screen"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 2.5 : 1,
          opacity: isVisible ? 1 : 0
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5
        }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-accent-blue rounded-full pointer-events-none z-[9998] mix-blend-screen opacity-60"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? '#bc13fe' : '#00f2ff',
          opacity: isVisible ? 0.6 : 0
        }}
        transition={{
            type: "spring",
            stiffness: 250,
            damping: 20,
            mass: 0.8
        }}
      />
    </>
  );
};

export default CustomCursor;
