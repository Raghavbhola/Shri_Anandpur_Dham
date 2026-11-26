import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Train, Car, ShieldCheck, Phone, Mail, Landmark } from 'lucide-react';
import { contentData } from './data/dhamData';
import GlassNavbar from './components/GlassNavbar';
import ScrollJourney from './components/ScrollJourney';

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeSection, setActiveSection] = useState('home');
  const data = contentData[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-white relative">
      {/* Floating Glass Navbar */}
      <GlassNavbar
        data={data}
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
      />

      {/* Gate Entry + 4 Sequential Sacred Stops */}
      <main>
        <div onMouseEnter={() => setActiveSection('home')}>
          <ScrollJourney data={data} />
        </div>

        {/* Seva & Trust Section */}
        <section
          id="seva"
          onMouseEnter={() => setActiveSection('seva')}
          className="relative py-24 px-4 md:px-10 bg-gradient-to-b from-slate-950 via-sky-950/60 to-slate-950"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <span className="px-4 py-1.5 rounded-full glass-pill text-xs uppercase tracking-widest text-amber-200">
                Shri Anandpur Trust
              </span>
              <h2 className="font-sacred text-3xl md:text-5xl font-bold mt-4 text-white">
                {lang === 'en' ? 'Seva & Humanitarian Initiatives' : 'सेवा एवं मानव कल्याण प्रकल्प'}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {data.sevaCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-3xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-300/20 border border-amber-200/40 flex items-center justify-center mb-5">
                      <Heart className="w-6 h-6 text-amber-200" />
                    </div>
                    <h3 className="font-sacred text-xl font-bold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-white/85 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section
          id="gallery"
          onMouseEnter={() => setActiveSection('gallery')}
          className="py-20 px-4 md:px-10 max-w-7xl mx-auto"
        >
          <h2 className="font-sacred text-3xl md:text-4xl font-bold text-center mb-12">
            {lang === 'en' ? 'Glimpses of the Dham' : 'पावन धाम की झलकियाँ'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.stops.map((item) => (
              <motion.div
                key={item.step}
                whileHover={{ scale: 1.03 }}
                className="group relative h-72 rounded-3xl overflow-hidden glass-card p-1.5"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-3 bottom-3 glass-dark-panel rounded-2xl px-4 py-2.5">
                  <p className="text-xs text-amber-200 font-semibold">{item.tag}</p>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Darshan & Kaise Pahunchein */}
        <section
          id="darshan"
          onMouseEnter={() => setActiveSection('darshan')}
          className="py-20 px-4 md:px-10 max-w-6xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12">
            <h2 className="font-sacred text-2xl md:text-4xl font-bold text-white mb-8">
              {lang === 'en' ? 'Darshan & How to Reach' : 'दर्शन एवं कैसे पहुँचें'}
            </h2>

            <div className="grid md:grid-cols-2 gap-6 text-sm md:text-base">
              <div className="glass-dark-panel rounded-2xl p-5 flex items-start gap-4">
                <MapPin className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90">{data.darshanInfo.location}</p>
              </div>
              <div className="glass-dark-panel rounded-2xl p-5 flex items-start gap-4">
                <Train className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90">{data.darshanInfo.rail}</p>
              </div>
              <div className="glass-dark-panel rounded-2xl p-5 flex items-start gap-4">
                <Car className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90">{data.darshanInfo.road}</p>
              </div>
              <div className="glass-dark-panel rounded-2xl p-5 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90">{data.darshanInfo.note}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer
        id="contact"
        onMouseEnter={() => setActiveSection('contact')}
        className="border-t border-white/15 py-12 px-4 md:px-10 bg-slate-950/90"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Landmark className="w-6 h-6 text-amber-300" />
            <div>
              <p className="font-sacred font-bold text-lg text-white">{data.brand}</p>
              <p className="text-xs text-white/70">
                {lang === 'en'
                  ? 'Isagarh, District Ashoknagar, Madhya Pradesh'
                  : 'ईसागढ़, जिला अशोकनगर, मध्य प्रदेश'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-300" /> Shri Anandpur Trust Office
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-300" /> info@shrianandpurdham.org
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}