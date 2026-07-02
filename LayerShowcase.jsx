import { motion } from 'framer-motion';
import { showcaseLayers } from '../data/content';

export default function LayerShowcase() {
  return (
    <section id="showcase" className="showcase-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Every Layer Moves <span className="text-gradient">With Purpose</span></h2>
        </div>

        <div className="showcase-grid">
          {showcaseLayers.map((layer, i) => (
            <motion.div 
              key={i}
              className="glass-panel showcase-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: layer.delay }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                rotateX: 5, 
                rotateY: 5, 
                scale: 1.05,
                borderColor: 'var(--neon-cyan)'
              }}
              style={{ perspective: 1000 }}
            >
              <div className="card-shimmer"></div>
              <h3 className="card-title">{layer.title}</h3>
              <p className="card-desc">{layer.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
