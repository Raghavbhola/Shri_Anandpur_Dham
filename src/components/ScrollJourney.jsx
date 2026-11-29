import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import {
  Landmark,
  Heart,
  MapPin,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Sparkles,
  Compass,
  X,
} from 'lucide-react';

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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0005,
  });

  // 1. Top Hero: wipe/mask reveal out on scroll + depth contrast between image & card
  const heroClip = useTransform(
    smoothProgress,
    [0, 0.14],
    ['inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)']
  );
  const heroBgScale = useTransform(smoothProgress, [0, 0.14], [1, 1.09]);
  const heroBgY = useTransform(smoothProgress, [0, 0.14], ['0%', '8%']);
  const heroCardY = useTransform(smoothProgress, [0, 0.13], [0, -42]);

  // 2. Gate Entry push-in + parallax depth + Jaykara reveal
  const gateEnterScale = useTransform(smoothProgress, [0.04, 0.22], [0.96, 1.28]);
  const gateEnterOpacity = useTransform(smoothProgress, [0.03, 0.12, 0.21, 0.26], [0, 1, 1, 0]);
  const gateParallaxY = useTransform(smoothProgress, [0.04, 0.23], ['4%', '-5%']);

  const jaykaraOpacity = useTransform(smoothProgress, [0.11, 0.18, 0.95, 1.0], [0, 1, 1, 0]);
  const jaykaraY = useTransform(smoothProgress, [0.11, 0.18], [28, 0]);
  const jaykaraScale = useTransform(smoothProgress, [0.11, 0.19], [0.96, 1]);

  // 3. 5 Mandirs across 0.24 -> 1.00
  const m1Opacity = useTransform(smoothProgress, [0.24, 0.29, 0.37, 0.40], [0, 1, 1, 0]);
  const m1BgScale = useTransform(smoothProgress, [0.24, 0.40], [1.1, 1.0]);
  const m1BgY = useTransform(smoothProgress, [0.24, 0.40], ['3%', '-4%']);
  const m1CardY = useTransform(smoothProgress, [0.24, 0.30, 0.40], [36, 0, -24]);

  const m2Opacity = useTransform(smoothProgress, [0.39, 0.44, 0.52, 0.55], [0, 1, 1, 0]);
  const m2BgScale = useTransform(smoothProgress, [0.39, 0.55], [1.1, 1.0]);
  const m2BgY = useTransform(smoothProgress, [0.39, 0.55], ['3%', '-4%']);
  const m2CardY = useTransform(smoothProgress, [0.39, 0.45, 0.55], [36, 0, -24]);

  const m3Opacity = useTransform(smoothProgress, [0.54, 0.59, 0.67, 0.70], [0, 1, 1, 0]);
  const m3BgScale = useTransform(smoothProgress, [0.54, 0.70], [1.1, 1.0]);
  const m3BgY = useTransform(smoothProgress, [0.54, 0.70], ['3%', '-4%']);
  const m3CardY = useTransform(smoothProgress, [0.54, 0.60, 0.70], [36, 0, -24]);

  const m4Opacity = useTransform(smoothProgress, [0.69, 0.74, 0.82, 0.85], [0, 1, 1, 0]);
  const m4BgScale = useTransform(smoothProgress, [0.69, 0.85], [1.1, 1.0]);
  const m4BgY = useTransform(smoothProgress, [0.69, 0.85], ['3%', '-4%']);
  const m4CardY = useTransform(smoothProgress, [0.69, 0.75, 0.85], [36, 0, -24]);

  const m5Opacity = useTransform(smoothProgress, [0.84, 0.89, 0.98, 1.0], [0, 1, 1, 1]);
  const m5BgScale = useTransform(smoothProgress, [0.84, 1.0], [1.1, 1.0]);
  const m5BgY = useTransform(smoothProgress, [0.84, 1.0], ['3%', '-2%']);
  const m5CardY = useTransform(smoothProgress, [0.84, 0.90, 1.0], [36, 0, -12]);

  const mandirMotion = [
    { opacity: m1Opacity, bgScale: m1BgScale, bgY: m1BgY, cardY: m1CardY },
    { opacity: m2Opacity, bgScale: m2BgScale, bgY: m2BgY, cardY: m2CardY },
    { opacity: m3Opacity, bgScale: m3BgScale, bgY: m3BgY, cardY: m3CardY },
    { opacity: m4Opacity, bgScale: m4BgScale, bgY: m4BgY, cardY: m4CardY },
    { opacity: m5Opacity, bgScale: m5BgScale, bgY: m5BgY, cardY: m5CardY },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalMandirs = data.stops.length;

  return (
    <section id="home" ref={containerRef} className="relative h-[640vh] w-full">
      <div id="dham" className="pointer-events-none absolute top-[24%] left-0 h-1 w-full" />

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
              {/* YAHAN SE GLASSMORPHISM CARD SHURU HOTA HAI (Compact Size) */}
              <motion.div
                initial={{ x: -28, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: PREMIUM_EASE }}
                className="glass-card rounded-2xl p-4 md:p-5 max-w-[290px] w-full shadow-[0_20px_50px_rgba(2,6,23,0.45)]"
              >
                <h1 className="font-sacred text-xl md:text-2xl font-bold text-white text-center drop-shadow">
                  {data.heroTitle}
                </h1>
                <LotusDivider />
                <p className="text-center text-white/95 text-xs md:text-sm mt-1.5 mb-4 leading-relaxed">
                  {data.heroDesc}
                </p>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => scrollTo('dham')}
                    className="gold-btn w-full py-2 px-4 rounded-full text-slate-950 font-semibold text-xs md:text-sm flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.98] transition cursor-pointer"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    <span>{data.ctaPrimary}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => scrollTo('seva')}
                    className="w-full py-2 px-4 rounded-full bg-slate-900/35 hover:bg-slate-900/50 border border-white/35 text-white font-medium text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 text-amber-200" />
                    <span>{data.ctaSecondary}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white/80" />
                  </button>

                  <button
                    onClick={() => scrollTo('darshan')}
                    className="w-full py-2 px-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white font-medium text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-amber-200" />
                    <span>{data.ctaTertiary}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white/80" />
                  </button>
                </div>
              </motion.div>
              {/* YAHAN PAR GLASSMORPHISM CARD KHATAM HOTA HAI */}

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

        {/* GATE ENTRY IMAGE WITH CAMERA PUSH-IN & PARALLAX */}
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
            {data.jaykaraSub} 
          </p>
        </motion.div>

        {/* 5 MANDIRS WITH LAYERED PARALLAX & CLICK TO ENTER / 360° DARSHAN */}
        <div className="absolute inset-0 z-10">
          {data.stops.map((stop, idx) => {
            const motionSet = mandirMotion[idx] || mandirMotion[mandirMotion.length - 1];
            const { opacity, bgScale, bgY, cardY } = motionSet;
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
                      Mandir {idx + 1} / {totalMandirs}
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

                  <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between gap-3 text-xs md:text-sm text-amber-100/90">
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>{stop.highlight}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-300/20 border border-amber-200/45 text-amber-200 font-semibold shrink-0">
                      <Compass className="w-4 h-4" />
                      Click to Enter • 360°
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* STRUCTURED CLICK TO ENTER / 360° DARSHAN VIEW WITH BACK OPTION */}
      <AnimatePresence>
        {enteredMandir && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: PREMIUM_EASE }}
            onClick={() => setEnteredMandir(null)}
            className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.4, ease: PREMIUM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-3xl overflow-hidden border border-amber-200/35 bg-slate-900 shadow-[0_30px_90px_rgba(0,0,0,0.85)] my-auto"
            >
              {/* Top Header Bar with Explicit Back & Close Buttons */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/15 bg-slate-950/75">
                <button
                  type="button"
                  onClick={() => setEnteredMandir(null)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-300/15 hover:bg-amber-300/25 border border-amber-200/40 text-amber-200 text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <div className="text-center min-w-0">
                  <p className="text-[11px] uppercase tracking-widest text-amber-200/85">
                    360° Darshan View
                  </p>
                  <h3 className="font-sacred text-base sm:text-xl font-bold text-white truncate">
                    {enteredMandir.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setEnteredMandir(null)}
                  aria-label="Close Mandir View"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition cursor-pointer"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Structured Two-Column Body: 360° Viewer Left + Mandir Info & Back Action Right */}
              <div className="grid lg:grid-cols-12 gap-6 p-4 sm:p-6">
                <div className="lg:col-span-8">
                  <Mandir360Viewer mandir={enteredMandir} />
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-slate-950/65 border border-white/15 p-5 space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-300/15 border border-amber-200/35 text-amber-200 text-xs font-semibold">
                      {enteredMandir.tag}
                    </span>
                    <h4 className="font-sacred text-xl sm:text-2xl font-bold text-white">
                      {enteredMandir.title}
                    </h4>
                    <p className="text-amber-200/90 text-xs sm:text-sm font-medium">
                      {enteredMandir.subtitle}
                    </p>
                    <p className="text-white/85 text-xs sm:text-sm leading-relaxed">
                      {enteredMandir.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/15">
                    <div className="flex items-center gap-2 text-xs text-amber-100/90">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>{enteredMandir.highlight}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setEnteredMandir(null)}
                      className="gold-btn w-full py-2.5 px-4 rounded-full text-slate-950 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-105 transition cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Tour</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}