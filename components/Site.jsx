'use client';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '@/context/ThemeContext';
import { ProjectsProvider } from '@/context/ProjectsContext';
import IntroLoader from './IntroLoader';
import ScrollProgress from './ScrollProgress';
import BackToTop from './BackToTop';
import Navbar from './Navbar';
import Stage from './Stage';
import Hero from './Hero';
import Reel from './Reel';
import OpenSource from './OpenSource';
import Skills from './Skills';
import About from './About';
import Experience from './Experience';
import Highlights from './Highlights';
import Systems from './Systems';
import TechStack from './TechStack';
import Education from './Education';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';

export default function Site({ projectsData }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ProjectsProvider value={projectsData}>
          <div className="app-shell">
            <a href="#main" className="skip-link">Skip to content</a>
            <IntroLoader />
            <ScrollProgress />
            <Navbar />
            <Stage />
            <main id="main">
              <Hero />
              <Highlights />
              <Reel />
              <OpenSource />
              <Experience />
              <Skills />
              <Systems />
              <TechStack />
              <About />
              <Education />
              <Services />
              <Contact />
            </main>
            <Footer />
            <BackToTop />
          </div>
        </ProjectsProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
