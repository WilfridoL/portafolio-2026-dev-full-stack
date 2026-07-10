import '@coreui/coreui/dist/css/coreui.min.css';
import './index.css';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Technologies from './components/Technologies';
import Projects     from './components/Projects';
import Services     from './components/Services';
import Contact      from './components/Contact';
import Footer       from './components/Footer';

export default function App() {
  // Activa animaciones de scroll en toda la app
  useScrollReveal();

  return (
    <div style={{ minHeight:'100vh' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Technologies />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
