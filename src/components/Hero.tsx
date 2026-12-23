import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { siteMeta } from '../data/projects';

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress, scrollY } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0vh', '16vh']);

  const baseX = useMotionValue(0);
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef<number>(-1);
  useAnimationFrame((_t, delta) => {
    if (prefersReducedMotion) return;
    let moveBy = directionFactor.current * 2.2 * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = 1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = -1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  const marqueeX = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <section
      id="top"
      ref={container}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#1C1D20] text-white flex flex-col justify-end"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="w-full h-full absolute inset-0 pointer-events-none z-0"
      >
        <img
          src="/pic.webp"
          alt={`${siteMeta.name} — student and developer from Sri Lanka`}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-bottom opacity-85 scale-105 translate-y-6 md:translate-y-12"
        />
        <div className="absolute inset-x-0 bottom-0 h-80 md:h-72 bg-gradient-to-t from-[#1C1D20] via-[#1C1D20]/75 to-transparent" />
      </motion.div>

      {/* Foreground content */}
      <div className="relative z-10 w-full flex flex-col justify-end min-h-[100svh] pb-6 md:pb-8 pointer-events-none">
        {/* Desktop Location Globe Hanger */}
        <div className="hidden md:block absolute left-0 top-[42%] -translate-y-1/2 w-[300px] h-[121px] z-20 pointer-events-auto">
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full text-[#1C1D20] fill-current"
            viewBox="0 0 300 121"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M239.633657,0 C272.770742,1.0182436e-15 299.633657,26.862915 299.633657,60 C299.633657,93.137085 272.770742,120 239.633657,120 L0,120 L0,0 L239.633657,0 Z M239.633657,18.7755102 C216.866,18.7755102 198.409167,37.232343 198.409167,60 C198.409167,82.767657 216.866,101.22449 239.633657,101.22449 C262.401314,101.22449 280.858147,82.767657 280.858147,60 C280.858147,37.232343 262.401314,18.7755102 239.633657,18.7755102 Z" />
          </svg>
          <p className="absolute left-[40px] top-1/2 -translate-y-1/2 text-base font-light text-white leading-tight">
            <span className="block">Located</span>
            <span className="block">in</span>
            <span className="block">{siteMeta.location}</span>
          </p>
          <div className="digital-ball" aria-hidden="true">
            <div className="overlay" />
            <div className="globe">
              <div className="globe-wrap">
                <div className="circle" />
                <div className="circle" />
                <div className="circle" />
                <div className="circle-hor" />
                <div className="circle-hor-middle" />
              </div>
            </div>
          </div>
        </div>

        {/* Role & Mobile location pill */}
        <div className="w-full px-6 md:px-16 flex flex-col md:flex-row justify-between md:justify-end items-start md:items-end gap-6 mb-8 md:mb-14">
          <div className="md:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1D20]/85 backdrop-blur-sm border border-white/20 text-xs text-white shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-[#7c8fff]" aria-hidden="true" />
            <span>Located in {siteMeta.location}</span>
          </div>

          <div className="flex flex-col">
            <ArrowDownRight className="w-10 h-10 md:w-12 md:h-12 mb-3 text-white/90" aria-hidden="true" />
            <h2 className="text-2xl md:text-4xl font-medium tracking-tight leading-snug">
              Student, Builder
              <br />
              Freelance Designer &amp; Developer
            </h2>
          </div>
        </div>

        {/* Marquee with exactly ONE semantic <h1> */}
        <div className="w-full overflow-hidden flex whitespace-nowrap mb-10 md:mb-0">
          <motion.div
            style={prefersReducedMotion ? undefined : { x: marqueeX }}
            className="flex w-max items-center"
          >
            <h1 className="text-[14vw] md:text-[11.5vw] leading-none font-medium tracking-tighter pr-8 m-0 flex items-center select-none">
              {siteMeta.name}
              <span aria-hidden="true" className="text-gray-500 mx-4 md:mx-8">
                —
              </span>
            </h1>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                aria-hidden="true"
                className="text-[14vw] md:text-[11.5vw] leading-none font-medium tracking-tighter pr-8 m-0 flex items-center select-none"
              >
                {siteMeta.name}
                <span className="text-gray-500 mx-4 md:mx-8">—</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
