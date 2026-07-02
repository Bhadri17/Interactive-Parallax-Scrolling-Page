import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { storyPoints } from '../data/content';

export default function StorySection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const sectionY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section id="story" ref={containerRef} className="story-section">
      <motion.div className="container" style={{ y: sectionY }}>
        <div className="section-header">
          <h2 className="section-title">Built for <span className="text-gradient">Dimensional</span> Storytelling</h2>
          <p className="section-subtitle">Experience a narrative that unfolds across multiple layers of depth.</p>
        </div>

        <div className="story-grid">
          {storyPoints.map((point, i) => (
            <motion.div 
              key={i}
              className="glass-panel story-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="story-card-number">0{i + 1}</div>
              <h3 className="story-card-title">{point.title}</h3>
              <p className="story-card-desc">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
