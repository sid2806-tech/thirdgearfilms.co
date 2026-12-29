import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { FilmsPage } from './components/FilmsPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { FooterSection } from './components/FooterSection';
import { LegalModal, ProjectModal } from './components/Modals';
import { Preloader } from './components/Preloader';
import { CurtainTransition } from './components/CurtainTransition';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(6);
  const [activeProject, setActiveProject] = useState(null);
  const [activeCutIndex, setActiveCutIndex] = useState(0);
  const [legalModal, setLegalModal] = useState(null);
  const [selectedService, setSelectedService] = useState('Production Shoot');
  const lenisRef = useRef(null);
  const curtainRef = useRef(null);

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

  const performScrollToTarget = (targetId) => {
    setTimeout(() => {
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -95, duration: 1.0 });
          return;
        }
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }, 60);
  };

  const navigatePage = (page, targetId) => {
    if (page === currentPage) {
      performScrollToTarget(targetId);
      return;
    }

    if (curtainRef.current) {
      curtainRef.current.play(() => {
        setCurrentPage(page);
        performScrollToTarget(targetId);
      });
    } else {
      setCurrentPage(page);
      performScrollToTarget(targetId);
    }
  };

  const handleOpenProject = (project, cutIndex = 0) => {
    setActiveProject(project);
    setActiveCutIndex(cutIndex);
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
      {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}
      <CurtainTransition ref={curtainRef} />

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-thumb" style={{ height: `${scrollProgress}%` }} />
      </div>

      <Header
        currentPage={currentPage}
        onNavigatePage={navigatePage}
        onSelectService={setSelectedService}
      />

      <main>
        {currentPage === 'home' && (
          <HomePage
            introReady={introDone}
            onOpenProject={handleOpenProject}
            onNavigatePage={navigatePage}
            onBookService={handleBookService}
          />
        )}
        {currentPage === 'films' && (
          <FilmsPage
            onOpenProject={handleOpenProject}
            onNavigatePage={navigatePage}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            highlightedService={selectedService}
            onBookService={handleBookService}
            onNavigatePage={navigatePage}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedService={selectedService} />
        )}
      </main>

      <FooterSection
        showBottomCta={currentPage !== 'contact'}
        onNavigatePage={navigatePage}
        onOpenLegal={setLegalModal}
      />

      <ProjectModal
        project={activeProject}
        initialCutIndex={activeCutIndex}
        onClose={() => setActiveProject(null)}
        onBookCategory={(cat) => handleBookService(cat, 'contact')}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </>
  );
}
