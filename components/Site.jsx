'use client';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '@/context/ThemeContext';
import { ProjectsProvider } from '@/context/ProjectsContext';
import ScrollProgress from './ScrollProgress';
import CursorGlow from './CursorGlow';
import IntroLoader from './IntroLoader';
import CustomCursor from './CustomCursor';
import BackToTop from './BackToTop';
import Navbar from './Navbar';
import Hero from './Hero';
import Skills from './Skills';
import About from './About';
import Experience from './Experience';
import Projects from './Projects';
import OpenSource from './OpenSource';
import TechStack from './TechStack';
import Education from './Education';
import Contact from './Contact';
import Services from './Services';
import Footer from './Footer';

export default function Site({ projectsData }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ProjectsProvider value={projectsData}>
          <div className="app-shell">
            <a href="#main" className="skip-link">Skip to content</a>
            <IntroLoader />
            <CustomCursor />
            <ScrollProgress />
            <CursorGlow />
            <Navbar />
            <main id="main">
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
            <BackToTop />
          </div>
        </ProjectsProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
