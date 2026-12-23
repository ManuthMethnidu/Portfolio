import MagneticButton from './MagneticButton';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, type MouseEvent } from 'react';
import { scrollToTarget } from '../lib/lenis';
import { siteMeta } from '../data/projects';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToTarget(targetId);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 w-full px-6 py-6 md:px-10 md:py-8 flex justify-between items-center z-50 text-white"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget('#top');
          }}
          className="text-base md:text-lg font-medium tracking-tight hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#455CE9] rounded"
        >
          © {siteMeta.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((item) => (
            <MagneticButton key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="px-2 py-1 hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#455CE9] rounded"
              >
                {item.label}
              </a>
            </MagneticButton>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="p-2 -mr-2 rounded-full hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9]"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[120] bg-[#1C1D20] text-white flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex justify-between items-center">
              <span className="text-base font-medium text-gray-400">{siteMeta.name}</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 -mr-2 rounded-full hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9]"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="flex flex-col gap-6 text-4xl font-medium tracking-tight">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="hover:text-[#7c8fff] transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6 flex flex-wrap gap-5 text-sm text-gray-400">
              {siteMeta.socials.slice(0, 3).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
