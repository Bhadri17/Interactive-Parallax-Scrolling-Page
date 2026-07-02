import { motion } from 'framer-motion';
import { telemetryStats } from '../data/content';
import { AnimatedCounter } from './Stats';

export default function Dashboard() {
  return (
    <section id="dashboard" className="dashboard-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Motion Intelligence <span className="text-gradient">Dashboard</span></h2>
          <p className="section-subtitle">Real-time systemic metrics capturing the pulse of the network infrastructure.</p>
        </div>

        <motion.div 
          className="dashboard-panel glass-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="dashboard-grid">
            {telemetryStats.map((stat, i) => (
              <div key={i} className="stat-item">
                <div className="stat-value-container">
                  <span className="stat-number">
                    <AnimatedCounter to={stat.value} duration={2} />
                  </span>
                  <span className="stat-unit">{stat.unit}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="dashboard-footer">
            <div className="pulse-indicator">
              <div className="pulse-dot"></div>
              <span>SYSTEM ONLINE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
