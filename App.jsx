import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import ParallaxScene from './components/ParallaxScene';
import LayerShowcase from './components/LayerShowcase';
import Technology from './components/Technology';
import Dashboard from './components/Dashboard';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <ParallaxScene />
        <LayerShowcase />
        <Technology />
        <Dashboard />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
