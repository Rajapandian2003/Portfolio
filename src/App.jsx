import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LazyVideo from './components/LazyVideo';
import ScrollProgress from './components/ScrollProgress';

const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

export default function App() {
  return (
    <div className="page_shell">
      <ScrollProgress />

      <div className="container">
        <LazyVideo
          src="/assets/videos/galaxy.mp4"
          poster="/assets/videos/galaxy-poster.webp"
          className="bg_video"
          eager
        />
        <Navbar />
        <div className="blackhole_vid">
          <LazyVideo
            src="/assets/videos/blackhole.mp4"
            poster="/assets/videos/blackhole-poster.webp"
            eager
          />
        </div>
      </div>

      <main>
        <Hero />
        <Suspense fallback={<div className="section_fallback" />}>
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
