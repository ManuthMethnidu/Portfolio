/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Projects from './components/Projects';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import BackToTop from './components/BackToTop';
import { setLenisInstance } from './lib/lenis';

const LOADER_WORDS = ['Hello', 'Bonjour', 'Ciao', 'Olá', 'おい', 'Hallo', 'Ayubowan'];
const LOADER_STORAGE_KEY = 'portfolio_intro_seen';

function shouldSkipLoader(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(LOADER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

const Loader = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === LOADER_WORDS.length - 1) return;
    const timeout = window.setTimeout(
      () => setIndex((prev) => prev + 1),
      index === 0 ? 480 : 140
    );
    return () => window.clearTimeout(timeout);
  }, [index]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141516] text-white overflow-visible pointer-events-none"
      initial={{ y: 0 }}
      exit={{
        y: '-100vh',
        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      <div className="text-4xl md:text-5xl font-medium flex items-center relative z-10 h-16">
        <span className="w-2.5 h-2.5 rounded-full bg-white mr-4" />
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: index === 0 ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.08 }}
          >
            {LOADER_WORDS[index]}
          </motion.span>
        </AnimatePresence>
        <span className="w-2.5 h-2.5 rounded-full bg-white ml-4" />
      </div>

      <svg
        className="absolute top-full left-0 w-full h-[220px]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.path
          initial={{ d: 'M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z' }}
          exit={{
            d: [
              'M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z',
              'M 0 0 L 100 0 L 100 0 Q 50 100 0 0 Z',
              'M 0 0 L 100 0 L 100 0 Q 50 0 0 0 Z',
            ],
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          fill="#141516"
        />
      </svg>
    </motion.div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(() => !shouldSkipLoader());

  useEffect(() => {
    let rafId = 0;
    let disposed = false;
    let activeLenis: { raf: (t: number) => void; destroy: () => void } | null = null;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      import('lenis').then(({ default: Lenis }) => {
        if (disposed) return;
        const lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          touchMultiplier: 1.8,
        });
        activeLenis = lenis;
        setLenisInstance(lenis);

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = window.requestAnimationFrame(raf);
        };
        rafId = window.requestAnimationFrame(raf);
      });
    }

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      setLenisInstance(null);
      if (activeLenis) activeLenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!loading) return;
    const loaderTimer = window.setTimeout(() => {
      setLoading(false);
      try {
        window.sessionStorage.setItem(LOADER_STORAGE_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }, 1500);

    return () => window.clearTimeout(loaderTimer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#1C1D20] text-white min-h-screen selection:bg-[#455CE9] selection:text-white font-sans overflow-x-clip">
        <a href="#work" className="skip-link">
          Skip to projects
        </a>

        <CustomCursor />

        <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

        <BackToTop />

        {/* Main content mounts immediately so hero image/LCP and crawlers are never blocked */}
        <main className="w-full flex flex-col bg-[#1C1D20]">
          <Header />
          <Hero />
          <div className="bg-white text-[#1C1D20] w-full overflow-x-clip">
            <Intro />
            <Projects />
          </div>
          <Footer />
        </main>
      </div>
    </MotionConfig>
  );
}
