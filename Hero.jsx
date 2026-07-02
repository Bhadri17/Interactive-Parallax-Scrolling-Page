import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

export default function Hero() {
  const containerRef = useRef(null);
  const mouse = useMousePosition();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  const rotateX = mouse.normalizedY * -10;
  const rotateY = mouse.normalizedX * 10;

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="hero-section"
    >
      <div className="digital-grid animate-grid"></div>
      
      {/* Background Parallax Layers */}
      <motion.div 
        className="parallax-layer layer-1"
        style={{ y: backgroundY }}
      />
      
      <motion.div 
        className="parallax-layer layer-3"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]),
          rotateX,
          rotateY
        }}
      >
        <div className="floating-shape shape-1 animate-float-1" />
        <div className="floating-shape shape-2 animate-float-2" />
      </motion.div>

      <motion.div 
        className="hero-content-wrapper"
        style={{ 
          y: textY,
          rotateX: rotateX * 0.5, 
          rotateY: rotateY * 0.5 
        }}
      >
        <p className="hero-eyebrow">IMMERSIVE CYBERNETIC MOTION</p>
        <h1 className="hero-title">Experience Depth Through <span className="text-gradient">Intelligent Motion</span></h1>
        <p className="hero-subtitle">
          A futuristic parallax interface blending cybernetic visuals, holographic UI layers, responsive motion, and Apple-style product storytelling into one immersive web experience.
        </p>
        <div className="hero-cta">
          <a href="#story" className="btn btn-primary">Explore Experience</a>
          <a href="#technology" className="btn" style={{color: 'var(--text-secondary)'}}>View Technology</a>
        </div>
      </motion.div>
    </section>
  );
}
