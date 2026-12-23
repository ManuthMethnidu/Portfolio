import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { useCursorStore } from '../store';
import { allProjects } from '../data/projects';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const { type, active, projectId } = useCursorStore();
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);

  const cursorX = useSpring(pointerX, { stiffness: 520, damping: 42, mass: 0.25 });
  const cursorY = useSpring(pointerY, { stiffness: 520, damping: 42, mass: 0.25 });

  const previewX = useSpring(pointerX, { stiffness: 260, damping: 32, mass: 0.4 });
  const previewY = useSpring(pointerY, { stiffness: 260, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="tab"]');
      setIsHovering(Boolean(interactive));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) return null;

  const activeIndex = projectId
    ? Math.max(0, allProjects.findIndex((p) => p.id === projectId))
    : 0;
  const showPreview = active && type === 'project' && projectId !== null;

  return (
    <>
      {/* Project preview card */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[90] overflow-hidden w-[380px] h-[200px] rounded-2xl shadow-2xl border border-white/10 bg-[#1C1D20]"
        style={{
          x: previewX,
          y: previewY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: showPreview ? 1 : 0.72,
          opacity: showPreview ? 1 : 0,
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="w-full h-full flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateY(-${activeIndex * 100}%)` }}
        >
          {allProjects.map((project) => (
            <div key={project.id} className="w-full h-full flex-shrink-0 bg-[#141518]">
              <img
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Main pointer ring */}
      <motion.div
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center rounded-full overflow-hidden transition-colors duration-200 ${
          showPreview
            ? 'w-20 h-20 bg-[#455CE9] text-white mix-blend-normal shadow-lg'
            : 'w-4 h-4 bg-white mix-blend-difference'
        }`}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering && !showPreview ? 2.4 : 1,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        <AnimatePresence>
          {showPreview && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="text-xs font-medium uppercase tracking-wider"
            >
              View
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
