import React, { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.scss';

// Components
import Navbar from './components/Navbar/Navbar';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import ScrollUpButton from './components/ScrollUpButton/ScrollUpButton';
import Footer from './components/Footer/Footer'; // Add this import

// Pages
import Home from './pages/Home/Home';
import Gallery from './pages/Gallery/Gallery';
import AboutUs from './pages/AboutUs/AboutUs';
import Contact from './pages/Contact/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    window.scrollTo({ top: 0, left: 0 });

    if (document.scrollingElement) {
      document.scrollingElement.scrollTop = 0;
    }

    if (document.body) {
      document.body.scrollTop = 0;
    }
  }, [pathname]);

  return null;
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const target = document.body;
    if (!target) return;

    let rafId = null;
    let latestEvent = null;

    const apply = () => {
      rafId = null;
      if (!latestEvent) return;

      const { clientX, clientY } = latestEvent;
      if (typeof clientX !== 'number' || typeof clientY !== 'number') return;

      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      const x = Math.max(0, Math.min(100, (clientX / width) * 100));
      const y = Math.max(0, Math.min(100, (clientY / height) * 100));

      target.style.setProperty('--nebula-x', `${x.toFixed(1)}%`);
      target.style.setProperty('--nebula-y', `${y.toFixed(1)}%`);
    };

    const onPointerMove = (event) => {
      latestEvent = event;
      if (rafId != null) return;
      rafId = window.requestAnimationFrame(apply);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <ScrollToTop />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer /> {/* Add Footer here */}
        <WhatsAppButton />
        <ScrollUpButton />
      </div>
    </Router>
  );
}

export default App;