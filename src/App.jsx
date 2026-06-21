import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import './App.css';

// Particle Background Component - Creates animated floating particles
const ParticleBackground = () => {
  // Generate 50 random particles with varying positions, sizes, and animation durations
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
  }));

  return (
    <div className="particles">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Typing Animation Component - Simulates typing effect for text
const TypingAnimation = ({ text, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let index = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        // Add one character at a time until complete
        if (index < text.length) {
          setDisplayText((prev) => prev + text[index]);
          index++;
        } else {
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span className="typing-text">
      {displayText}
      <span className="cursor">|</span>
    </span>
  );
};

// Main Profile Card Component - Enhanced with animations and interactions
const ProfileCard = () => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Track mouse position for spotlight and tilt effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
  };

  // Create 3D tilt effect based on mouse position
  const rotateX = useTransform(mouseY, [0, 400], [5, -5]);
  const rotateY = useTransform(mouseX, [0, 400], [-5, 5]);
  
  // Smooth spring animation for tilt effect
  const springConfig = { damping: 20, stiffness: 300 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  return (
    <div className="app-container">
      <ParticleBackground />
      
      <motion.div
        ref={ref}
        className="profile-card"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          rotateX: isHovered ? rotateXSpring : 0,
          rotateY: isHovered ? rotateYSpring : 0,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Spotlight effect */}
        <motion.div
          className="spotlight"
          style={{
            background: `radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(0, 245, 196, 0.1), transparent 40%)`,
          }}
        />
        
        {/* Animated border ring */}
        <motion.div
          className="photo-container"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
        >
          <img
            src="/img/profile.jpg"
            alt="Muhammed Ishaq"
            className="profile-photo"
          />
          <motion.div
            className="photo-ring"
            animate={{
              rotate: 360,
              boxShadow: [
                "0 0 20px rgba(0, 245, 196, 0.3)",
                "0 0 40px rgba(0, 245, 196, 0.6)",
                "0 0 20px rgba(0, 245, 196, 0.3)",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>

        {/* Name with gradient */}
        <motion.h2
          className="name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Muhammed Ishaq
        </motion.h2>

        {/* Title with typing animation */}
        <motion.p
          className="title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <TypingAnimation text="AI/ML Engineer & Full-Stack Developer, and Computer Scientist" delay={700} />
        </motion.p>

        {/* Bio with staggered reveal */}
        <motion.div
          className="bio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <p>Building intelligent systems and scalable web apps.</p>
          <p>CS Graduate · FUDMA · Keffi, Nigeria</p>
        </motion.div>

        {/* Social links with hover micro-interactions */}
        <motion.div
          className="socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {[
            { name: 'LinkedIn', url: 'https://linkedin.com/in/muaishaq' },
            { name: 'Instagram', url: 'https://instagram.com/muaishaq' },
            { name: 'Twitter/X', url: 'https://twitter.com/muaishaq' },
            { name: 'GitHub', url: 'https://github.com/muaishaq' },
          ].map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + (index * 0.1), duration: 0.4 }}
              whileHover={{ 
                scale: 1.05, 
                color: 'var(--neon-cyan)',
                textShadow: '0 0 10px rgba(0, 245, 196, 0.5)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              {social.name}
            </motion.a>
          ))}
        </motion.div>

        {/* CTA buttons with glow effects */}
        <motion.div
          className="buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <motion.a
            href="https://muaishaq-portfolio.netlify.app/#projects"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 30px rgba(0, 245, 196, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            See My Work
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/muaishaq"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
            whileHover={{ 
              scale: 1.05,
              backgroundColor: 'rgba(0, 245, 196, 0.1)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.a>
          <motion.a
            href="/cv/Muhammed_Ishaq_CV.pdf"
            className="secondary-button"
            download
            whileHover={{ 
              scale: 1.05,
              backgroundColor: 'rgba(0, 245, 196, 0.1)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
};

function App() {
  return <ProfileCard />;
}

export default App;