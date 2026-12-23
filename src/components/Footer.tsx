import MagneticButton from './MagneticButton';
import { ArrowDownRight } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { siteMeta } from '../data/projects';

export default function Footer() {
  const container = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-14%', '0%']);

  return (
    <footer
      ref={container}
      id="contact"
      className="bg-[#1C1D20] text-white pt-16 px-6 md:px-16 pb-10 rounded-t-[36px] md:rounded-t-[44px] mt-[-36px] md:mt-[-44px] relative z-20 overflow-hidden"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 border-b border-gray-700 pb-12 gap-10">
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gray-800 overflow-hidden shrink-0 border border-white/10">
                <img
                  src="/avatar.webp"
                  alt={siteMeta.name}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-[11vw] md:text-[5.5vw] leading-none font-medium tracking-tighter">
                Let&apos;s work
              </h2>
            </div>
            <h2 className="text-[11vw] md:text-[5.5vw] leading-none font-medium tracking-tighter ml-0 md:ml-20">
              together
            </h2>
            <ArrowDownRight className="w-10 h-10 md:w-12 md:h-12 mt-8 text-gray-400" aria-hidden="true" />
          </div>

          <div className="mt-4 md:mt-20 flex flex-col items-center">
            <MagneticButton className="inline-flex">
              <a
                href={`mailto:${siteMeta.email}`}
                className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-[#455CE9] text-white flex items-center justify-center text-base md:text-lg font-medium hover:bg-[#384cd1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get in touch
              </a>
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 mb-12">
          <MagneticButton className="inline-flex">
            <a
              href={`mailto:${siteMeta.email}`}
              className="px-7 py-3.5 rounded-full border border-gray-600 hover:bg-white hover:text-[#1C1D20] transition-colors text-base md:text-lg inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9]"
            >
              {siteMeta.email}
            </a>
          </MagneticButton>
          <MagneticButton className="inline-flex">
            <a
              href={siteMeta.phoneLink}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3.5 rounded-full border border-gray-600 hover:bg-white hover:text-[#1C1D20] transition-colors text-base md:text-lg inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9]"
            >
              {siteMeta.phoneDisplay}
            </a>
          </MagneticButton>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pt-6">
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-gray-400 uppercase tracking-widest text-xs mb-1">Version</p>
              <p className="text-sm md:text-base">2026 © {siteMeta.name}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-400">
              <a href="/llms.txt" className="hover:text-white transition-colors">
                llms.txt
              </a>
              <span aria-hidden="true" className="text-gray-600">·</span>
              <a href="/portfolio.json" className="hover:text-white transition-colors">
                portfolio.json
              </a>
              <span aria-hidden="true" className="text-gray-600">·</span>
              <a href="/.well-known/mcp.json" className="hover:text-white transition-colors">
                mcp.json
              </a>
              <span aria-hidden="true" className="text-gray-600">·</span>
              <a href="/sitemap.xml" className="hover:text-white transition-colors">
                sitemap.xml
              </a>
            </div>
          </div>

          <div>
            <p className="text-gray-400 uppercase tracking-widest text-xs mb-2 text-left md:text-right">
              Socials
            </p>
            <ul className="flex flex-wrap gap-5 md:gap-6 text-sm md:text-base">
              {siteMeta.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#455CE9] rounded"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
