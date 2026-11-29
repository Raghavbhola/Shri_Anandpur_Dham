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
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-3 left-0 right-0 z-50 px-3 md:px-6"
    >
      <nav className="max-w-5xl mx-auto glass-pill rounded-2xl md:rounded-full px-3 md:px-4 py-1.5 flex items-center justify-between">
        {/* Left Brand */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shadow-inner">
            <Landmark className="w-4 h-4 text-amber-200 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <p className="font-semibold text-xs md:text-sm tracking-wide text-white leading-tight drop-shadow">
              {data.brand}
            </p>
            <p className="text-[10px] text-white/85 tracking-wider leading-none">{data.motto}</p>
          </div>
        </motion.button>

        {/* Center Nav Links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {data.nav.map((item) => {
            const Icon = iconMap[item.id] || Home;
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 440, damping: 24 }}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-2.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isActive ? 'text-amber-200' : 'text-white/90 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    className="absolute inset-0 rounded-full bg-white/15 border border-white/30 shadow-[0_0_16px_rgba(251,191,36,0.25)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon
                  className={`w-3.5 h-3.5 relative z-10 ${
                    item.id === 'seva' ? 'text-white fill-white' : 'text-amber-200/90'
                  }`}
                />
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Right Language Switcher + Mobile Menu */}
        <div className="flex items-center gap-1.5">
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 440, damping: 24 }}
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-xs font-semibold text-white flex items-center gap-1 transition cursor-pointer"
            title="Switch Language"
          >
            <span>{lang === 'en' ? 'EN ▾' : 'हिं ▾'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 440, damping: 24 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 rounded-full bg-white/15 border border-white/30 text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Glass Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mt-2 max-w-5xl mx-auto glass-dark-panel rounded-2xl p-3 flex flex-col gap-1.5"
        >
          {data.nav.map((item) => {
            const Icon = iconMap[item.id] || Home;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection(item.id)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/15 text-white text-xs font-medium text-left"
              >
                <Icon className="w-3.5 h-3.5 text-amber-300" />
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </motion.div>
      )}
    </motion.header>
  );
}