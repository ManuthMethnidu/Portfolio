import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { siteMeta } from '../data/projects';

export default function Intro() {
  const words = siteMeta.tagline.split(' ');
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (!aboutOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAboutOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [aboutOpen]);

  return (
    <section id="about" className="py-20 md:py-40 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24 items-start">
        <div className="flex-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.15] tracking-tight text-[#1C1D20]">
          {words.map((word, i) => (
            <span
              key={i}
              className="mr-2 md:mr-3 overflow-hidden inline-flex align-bottom pb-1 md:pb-2"
            >
              <motion.span
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.025,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        <div className="md:w-[34%] flex flex-col justify-between items-start gap-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-base md:text-lg leading-relaxed text-gray-700"
          >
            {siteMeta.bio}
          </motion.p>

          <MagneticButton className="inline-flex">
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={aboutOpen}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#1C1D20] text-white flex items-center justify-center text-base md:text-lg font-medium hover:bg-[#455CE9] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#455CE9]"
            >
              About me
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Compact Capabilities Strip */}
      <div className="max-w-7xl mx-auto mt-16 md:mt-24 pt-10 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {siteMeta.focusAreas.map((area, index) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs font-mono text-gray-400">0{index + 1}</span>
            <h3 className="text-lg font-medium text-[#1C1D20] mt-2 mb-2">{area.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{area.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Accessible About Drawer / Modal */}
      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-dialog-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setAboutOpen(false)}
            className="fixed inset-0 z-[130] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.99, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#1C1D20] text-white p-6 md:p-10 shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/avatar.webp"
                    alt={siteMeta.name}
                    width={56}
                    height={56}
                    className="w-14 h-14 rounded-full object-cover border border-white/15"
                  />
                  <div>
                    <h2 id="about-dialog-title" className="text-2xl font-medium tracking-tight">
                      {siteMeta.name}
                    </h2>
                    <p className="text-sm text-gray-400">
                      {siteMeta.role} · {siteMeta.location}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  aria-label="Close about dialog"
                  className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-gray-300 leading-relaxed mb-8">{siteMeta.bio}</p>

              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                  Core Stack &amp; Focus
                </h3>
                <div className="flex flex-wrap gap-2">
                  {siteMeta.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`mailto:${siteMeta.email}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#455CE9] text-white font-medium hover:bg-[#384cd1] transition-colors"
                >
                  Email me
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/ManuthMethnidu"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-gray-200 hover:bg-white hover:text-[#1C1D20] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/llms.txt"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-gray-300 hover:text-white transition-colors font-mono text-xs"
                >
                  llms.txt
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
