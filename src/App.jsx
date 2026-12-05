import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import TechStack from './components/TechStack';
import Education from './components/Education';
import Contact from './components/Contact';
import Services from './components/Services';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <OpenSource />
        <Skills />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Education />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
