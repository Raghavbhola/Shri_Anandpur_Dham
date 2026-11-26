import { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Landmark, Heart, Image, MapPin, Mail, Menu, X } from 'lucide-react';

const iconMap = {
  home: Home,
  dham: Landmark,
  seva: Heart,
  gallery: Image,
  darshan: MapPin,
  contact: Mail,
};

export default function GlassNavbar({ data, lang, setLang, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8"
    >
      <nav className="max-w-7xl mx-auto glass-pill rounded-2xl md:rounded-full px-4 md:px-6 py-2.5 flex items-center justify-between">
        {/* Left Brand */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shadow-inner">
            <Landmark className="w-5 h-5 text-amber-200 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <p className="font-semibold text-sm md:text-base tracking-wide text-white leading-tight drop-shadow">
              {data.brand}
            </p>
            <p className="text-[11px] text-white/85 tracking-wider">{data.motto}</p>
          </div>
        </button>

        {/* Center Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {data.nav.map((item) => {
            const Icon = iconMap[item.id] || Home;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3.5 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                  isActive ? 'text-amber-200' : 'text-white/90 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    className="absolute inset-0 rounded-full bg-white/15 border border-white/30 shadow-[0_0_20px_rgba(251,191,36,0.28)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 relative z-10 ${item.id === 'seva' ? 'text-white fill-white' : 'text-amber-200/90'}`} />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Language Switcher + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-xs md:text-sm font-semibold text-white flex items-center gap-1.5 transition cursor-pointer"
            title="Switch Language"
          >
            <span>{lang === 'en' ? 'EN ▾' : 'हिं ▾'}</span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-full bg-white/15 border border-white/30 text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mt-2 max-w-7xl mx-auto glass-dark-panel rounded-2xl p-4 flex flex-col gap-2"
        >
          {data.nav.map((item) => {
            const Icon = iconMap[item.id] || Home;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white/15 text-white text-sm font-medium text-left"
              >
                <Icon className="w-4 h-4 text-amber-300" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}
    </motion.header>
  );
}