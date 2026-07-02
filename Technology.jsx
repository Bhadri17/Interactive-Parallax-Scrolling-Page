import { motion } from 'framer-motion';
import { technologies } from '../data/content';

export default function Technology() {
  return (
    <section id="technology" className="technology-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Engineered for <span className="text-gradient">Smooth Motion</span></h2>
        </div>

        <div className="tech-grid">
          {technologies.map((tech, i) => (
            <motion.div 
              key={i}
              className="tech-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="tech-label-container">
                <span className="tech-label">{tech.label}</span>
                <span className="tech-value">{tech.value}</span>
              </div>
              <div className="tech-progress-bg">
                <motion.div 
                  className="tech-progress-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.progress}%` }}
                  transition={{ duration: 1, delay: 0.3 + (i * 0.1) }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
