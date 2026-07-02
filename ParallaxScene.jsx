import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

export default function ParallaxScene() {
  const containerRef = useRef(null);
  const mouse = useMousePosition();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateCore = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scaleCore = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section className="parallax-scene-section" ref={containerRef}>
      <div className="section-header">
        <h2 className="section-title">A Futuristic <span className="text-gradient">Interface in Motion</span></h2>
      </div>

      <div className="scene-container">
        <motion.div 
          className="cyber-core"
          style={{ 
            rotate: rotateCore,
            scale: scaleCore,
            rotateX: mouse.normalizedY * 20,
            rotateY: mouse.normalizedX * -20
          }}
        >
          <div className="core-ring ring-1"></div>
          <div className="core-ring ring-2"></div>
          <div className="core-ring ring-3"></div>
          <div className="core-center"></div>
        </motion.div>
      </div>
    </section>
  );
}
