import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { FooterSection } from './components/FooterSection';
import { LegalModal, ProjectModal } from './components/Modals';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(6);
  const [activeProject, setActiveProject] = useState(null);
  const [legalModal, setLegalModal] = useState(null);
  const [selectedService, setSelectedService] = useState('Production Shoot');
  const lenisRef = useRef(null);

  // Smooth inertia scroll powered by Lenis synced to GSAP ticker
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ progress }) => {
      ScrollTrigger.update();
      setScrollProgress(Math.min(100, Math.max(6, progress * 100)));
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Re-measure ScrollTrigger cleanly on page switches
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [currentPage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigatePage = (page, targetId) => {
    setCurrentPage(page);
    setTimeout(() => {
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -90, duration: 1.0 });
          return;
        }
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: !targetId });
      } else {
        window.scrollTo(0, 0);
      }
    }, 60);
  };

  const handleBookService = (serviceName, targetPage = 'contact') => {
    setSelectedService(serviceName);
    if (targetPage === 'about') {
      navigatePage('about', `service-${serviceName.toLowerCase().replace(/\s+/g, '-')}`);
    } else {
      navigatePage('contact');
    }
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-thumb" style={{ height: `${scrollProgress}%` }} />
      </div>

      <button
        type="button"
        className="floating-studio-badge"
        onClick={() => navigatePage('contact')}
        aria-label="Book a shoot with Third Gear Films"
      >
        <span className="floating-studio-badge__mark">3G.</span>
        <span className="floating-studio-badge__label">Book Shoot</span>
      </button>

      <Header
        currentPage={currentPage}
        onNavigatePage={navigatePage}
        onSelectService={setSelectedService}
      />

      <main>
        {currentPage === 'home' && (
          <HomePage
            onOpenProject={setActiveProject}
            onNavigatePage={navigatePage}
            onBookService={handleBookService}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            highlightedService={selectedService}
            onBookService={handleBookService}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedService={selectedService} />
        )}
      </main>

      <FooterSection
        showBottomCta={currentPage !== 'contact'}
        onNavigatePage={navigatePage}
        onOpenProject={setActiveProject}
        onOpenLegal={setLegalModal}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onBookCategory={(cat) => handleBookService(cat, 'contact')}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </>
  );
}
