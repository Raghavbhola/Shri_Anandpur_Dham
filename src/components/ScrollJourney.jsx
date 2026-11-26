import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Landmark, Heart, MapPin, ArrowRight, ChevronDown, Sparkles, Compass, X } from 'lucide-react';
import Mandir360Viewer from './Mandir360Viewer';

function LotusDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-2">
      <span className="h-[1px] w-16 md:w-28 bg-gradient-to-r from-transparent via-amber-200/90 to-amber-200" />
      <Sparkles className="w-5 h-5 text-amber-200 drop-shadow-[0_0_10px_rgba(253,224,71,0.85)]" />
      <span className="h-[1px] w-16 md:w-28 bg-gradient-to-l from-transparent via-amber-200/90 to-amber-200" />
    </div>
  );
}

const PREMIUM_EASE = [0.22, 1, 0.36, 1];

export default function ScrollJourney({ data }) {
  const containerRef = useRef(null);
  const [enteredMandir, setEnteredMandir] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Scroll velocity/physics smoothing via useSpring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0005,
  });

  // 1. Top Hero: wipe/mask reveal out on scroll + depth contrast between image & card
  const heroClip = useTransform(
    smoothProgress,
    [0, 0.16],
    ['inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)']
  );
  const heroBgScale = useTransform(smoothProgress, [0, 0.16], [1, 1.09]);
  const heroBgY = useTransform(smoothProgress, [0, 0.16], ['0%', '8%']);
  const heroCardY = useTransform(smoothProgress, [0, 0.15], [0, -42]);

  // 2. 2nd View: Gate Entry push-in + parallax depth + Jaykara reveal
  const gateEnterScale = useTransform(smoothProgress, [0.05, 0.25], [0.96, 1.28]);
  const gateEnterOpacity = useTransform(smoothProgress, [0.04, 0.14, 0.24, 0.29], [0, 1, 1, 0]);
  const gateParallaxY = useTransform(smoothProgress, [0.05, 0.26], ['4%', '-5%']);

  const jaykaraOpacity = useTransform(smoothProgress, [0.13, 0.21, 0.94, 1.0], [0, 1, 1, 0]);
  const jaykaraY = useTransform(smoothProgress, [0.13, 0.21], [28, 0]);
  const jaykaraScale = useTransform(smoothProgress, [0.13, 0.22], [0.96, 1]);

  // 3. 4 Post-Gate Mandirs: background image and foreground card move at different speeds/offsets
  const m1Opacity = useTransform(smoothProgress, [0.26, 0.32, 0.42, 0.46], [0, 1, 1, 0]);
  const m1BgScale = useTransform(smoothProgress, [0.26, 0.46], [1.1, 1.0]);
  const m1BgY = useTransform(smoothProgress, [0.26, 0.46], ['3%', '-4%']);
  const m1CardY = useTransform(smoothProgress, [0.26, 0.33, 0.46], [36, 0, -28]);

  const m2Opacity = useTransform(smoothProgress, [0.44, 0.50, 0.60, 0.64], [0, 1, 1, 0]);
  const m2BgScale = useTransform(smoothProgress, [0.44, 0.64], [1.1, 1.0]);
  const m2BgY = useTransform(smoothProgress, [0.44, 0.64], ['3%', '-4%']);
  const m2CardY = useTransform(smoothProgress, [0.44, 0.51, 0.64], [36, 0, -28]);

  const m3Opacity = useTransform(smoothProgress, [0.62, 0.68, 0.78, 0.82], [0, 1, 1, 0]);
  const m3BgScale = useTransform(smoothProgress, [0.62, 0.82], [1.1, 1.0]);
  const m3BgY = useTransform(smoothProgress, [0.62, 0.82], ['3%', '-4%']);
  const m3CardY = useTransform(smoothProgress, [0.62, 0.69, 0.82], [36, 0, -28]);

  const m4Opacity = useTransform(smoothProgress, [0.80, 0.86, 0.97, 1.0], [0, 1, 1, 1]);
  const m4BgScale = useTransform(smoothProgress, [0.80, 1.0], [1.1, 1.0]);
  const m4BgY = useTransform(smoothProgress, [0.80, 1.0], ['3%', '-2%']);
  const m4CardY = useTransform(smoothProgress, [0.80, 0.87, 1.0], [36, 0, -14]);

  const mandirMotion = [
    { opacity: m1Opacity, bgScale: m1BgScale, bgY: m1BgY, cardY: m1CardY },
    { opacity: m2Opacity, bgScale: m2BgScale, bgY: m2BgY, cardY: m2CardY },
    { opacity: m3Opacity, bgScale: m3BgScale, bgY: m3BgY, cardY: m3CardY },
    { opacity: m4Opacity, bgScale: m4BgScale, bgY: m4BgY, cardY: m4CardY },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={containerRef} className="relative h-[540vh] w-full">
      <div id="dham" className="pointer-events-none absolute top-[28%] left-0 h-1 w-full" />

      <div className="sticky top-0 h-screen w-full overflow-hidden bg-sky-950">
        {/* TOP HERO VIEW (Wipe/Mask Reveal + Parallax Depth) */}
        <motion.div
          style={{ clipPath: heroClip }}
          className="absolute inset-0 z-20 will-change-[clip-path]"
        >
          <motion.img
            style={{ scale: heroBgScale, y: heroBgY }}
            src="/images/gate-hero.jpg"
            alt="Shri Anandpur Dham Header"
            className="w-full h-full object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-900/15 via-transparent to-slate-950/60" />

          <motion.div
            style={{ y: heroCardY }}
            className="absolute inset-0 flex flex-col justify-end pb-10 px-4 md:px-10 max-w-7xl mx-auto will-change-transform"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <motion.div
                initial={{ x: -28, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: PREMIUM_EASE }}
                className="glass-card rounded-3xl p-6 md:p-7 max-w-sm w-full shadow-[0_20px_50px_rgba(2,6,23,0.45)]"
              >
                <h1 className="font-sacred text-2xl md:text-[26px] font-bold text-white text-center drop-shadow">
                  {data.heroTitle}
                </h1>
                <LotusDivider />
                <p className="text-center text-white/95 text-sm md:text-base mt-2 mb-5 leading-relaxed">
                  {data.heroDesc}
                </p>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => scrollTo('dham')}
                    className="gold-btn w-full py-3 px-5 rounded-full text-slate-950 font-semibold text-sm md:text-base flex items-center justify-center gap-2.5 hover:brightness-105 active:scale-[0.99] transition cursor-pointer"
                  >
                    <Landmark className="w-4 h-4" />
                    <span>{data.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => scrollTo('seva')}
                    className="w-full py-2.5 px-5 rounded-full bg-slate-900/35 hover:bg-slate-900/50 border border-white/35 text-white font-medium text-sm flex items-center justify-center gap-2.5 transition cursor-pointer"
                  >
                    <Heart className="w-4 h-4 text-amber-200" />
                    <span>{data.ctaSecondary}</span>
                    <ArrowRight className="w-4 h-4 text-white/80" />
                  </button>

                  <button
                    onClick={() => scrollTo('darshan')}
                    className="w-full py-2.5 px-5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white font-medium text-sm flex items-center justify-center gap-2.5 transition cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-amber-200" />
                    <span>{data.ctaTertiary}</span>
                    <ArrowRight className="w-4 h-4 text-white/80" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.15, ease: PREMIUM_EASE }}
                className="self-center md:self-end glass-pill rounded-full px-4 py-2 flex items-center gap-2 text-xs md:text-sm text-white/95"
              >
                <span>{data.scrollHint}</span>
                <ChevronDown className="w-4 h-4 text-amber-200 animate-bounce" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* 2ND VIEW: GATE ENTRY IMAGE WITH CAMERA PUSH-IN & PARALLAX */}
        <motion.div
          style={{ scale: gateEnterScale, opacity: gateEnterOpacity, y: gateParallaxY }}
          className="pointer-events-none absolute inset-0 z-15 origin-center will-change-transform"
        >
          <img
            src="/images/gate-wide.jpg"
            alt="Entering Through the Gate"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-amber-950/15 to-slate-950/35" />
        </motion.div>

        {/* JAYKARA REVEAL */}
        <motion.div
          style={{ opacity: jaykaraOpacity, y: jaykaraY, scale: jaykaraScale }}
          className="pointer-events-none absolute top-24 inset-x-0 z-30 text-center px-4 will-change-transform"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-[2px] w-16 md:w-28 bg-gradient-to-r from-transparent to-amber-200" />
            <h2 className="font-sacred text-2xl sm:text-4xl md:text-5xl font-bold text-amber-50 tracking-wide drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)]">
              {data.jaykaraMain}
            </h2>
            <span className="hidden sm:block h-[2px] w-16 md:w-28 bg-gradient-to-l from-transparent to-amber-200" />
          </div>
          <p className="font-invocation italic text-xl sm:text-3xl text-white mt-1 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            {data.jaykaraSub} 🙏🏻
          </p>
        </motion.div>

        {/* 4 POST-GATE MANDIRS WITH LAYERED PARALLAX & CLICK-TO-ENTER */}
        <div className="absolute inset-0 z-10">
          {data.stops.map((stop, idx) => {
            const { opacity, bgScale, bgY, cardY } = mandirMotion[idx];
            return (
              <motion.div
                key={stop.id}
                style={{ opacity }}
                className="absolute inset-0 flex items-end md:items-center justify-start p-4 md:p-12 will-change-transform"
              >
                <motion.img
                  style={{ scale: bgScale, y: bgY }}
                  src={stop.image}
                  alt={stop.title}
                  className="absolute inset-0 w-full h-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-transparent" />

                <motion.div
                  style={{ y: cardY }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                  onClick={() => setEnteredMandir(stop)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setEnteredMandir(stop)}
                  className="relative z-10 max-w-xl glass-dark-panel rounded-3xl p-6 md:p-8 mb-8 md:mb-0 mt-24 cursor-pointer transition hover:border-amber-200/60 shadow-[0_24px_60px_rgba(2,6,23,0.55)]"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-3.5 py-1 rounded-full bg-amber-300/20 border border-amber-200/40 text-amber-200 text-xs font-semibold tracking-wider uppercase">
                      {stop.tag}
                    </span>
                    <span className="font-sacred text-lg font-bold text-white/65">
                      Mandir {idx + 1} / 4
                    </span>
                  </div>

                  <h3 className="font-sacred text-2xl md:text-4xl font-bold text-white">
                    {stop.title}
                  </h3>
                  <p className="text-amber-200/95 font-medium text-sm md:text-base mt-1">
                    {stop.subtitle}
                  </p>

                  <p className="text-white/90 text-sm md:text-base leading-relaxed mt-4">
                    {stop.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between gap-2 text-xs md:text-sm text-amber-100/90">
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>{stop.highlight}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-300/15 border border-amber-200/35 text-amber-200 font-semibold">
                      <Compass className="w-4 h-4" />
                      Enter
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CLICK-TO-ENTER MANDIR ZOOM TRANSITION (360° SLOT READY) */}
      <AnimatePresence>
        {enteredMandir && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: PREMIUM_EASE }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.45, ease: PREMIUM_EASE }}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-amber-200/35 bg-slate-900 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                onClick={() => setEnteredMandir(null)}
                aria-label="Close Mandir View"
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white border border-white/20 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 md:h-96 w-full overflow-hidden">
                <motion.img
                  initial={{ scale: 1.18 }}
                  animate={{ scale: 1.03 }}
                  transition={{ duration: 0.9, ease: PREMIUM_EASE }}
                  src={enteredMandir.image}
                  alt={enteredMandir.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-amber-300/20 text-amber-200 border border-amber-200/40">
                    {enteredMandir.tag}
                  </span>
                  <h3 className="font-sacred text-2xl md:text-4xl font-bold text-white mt-2">
                    {enteredMandir.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <p className="text-white/90 text-sm md:text-base leading-relaxed">
                  {enteredMandir.description}
                </p>
                <Mandir360Viewer mandir={enteredMandir} />
              <div
                  data-mandir-360={enteredMandir.id}
                  className="rounded-2xl border border-dashed border-amber-200/40 bg-slate-950/65 p-4 text-xs md:text-sm text-amber-100/85 flex items-center justify-between"
                >
                  <span>360° Interactive View Slot — Ready for Next Phase</span>
                  <span className="text-amber-300 font-medium">{enteredMandir.id}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}