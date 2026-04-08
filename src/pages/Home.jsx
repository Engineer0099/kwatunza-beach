import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Calendar, Music, Coffee, Sun as WeatherSun, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [weather] = useState({ temp: 31, cond: 'Sunny' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=2000" 
            alt="Kwatunza Beach Sunset" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
        </div>

        <div className="container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl text-center lg:text-left"
          >
            <motion.span variants={itemVariants} className="inline-block px-4 py-2 rounded-full glass text-sm font-bold tracking-[0.2em] text-[var(--primary)] mb-6 uppercase">
              The Ultimate Coastal Sanctuary
            </motion.span>
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-bold text-white mb-8 leading-[1.1]">
              Kwatunza <br/>
              <span className="text-gradient">Experience</span> 
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl">
              Where the Indian Ocean meets curated luxury. Discover Dar es Salaam's premier beach lounge and sunset destination.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <Link to="/booking" className="btn-primary flex items-center gap-2 group text-lg py-5 px-10">
                Book Your Table <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/gallery" className="btn-glass flex items-center gap-2 text-lg py-5 px-10">
                Explore The Vibes
              </Link>
            </motion.div>
          </motion.div>

          {/* Premium Weather Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="glass p-10 rounded-[40px] border-white/10 hidden lg:block relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
             <div className="relative z-10 flex items-center gap-8">
                <div className="p-6 bg-gradient-to-br from-orange-400 to-amber-600 text-white rounded-[28px] shadow-xl shadow-orange-500/20">
                   <WeatherSun size={48} />
                </div>
                <div>
                   <div className="flex items-center gap-2 text-white/60 mb-1">
                      <MapPin size={14} />
                      <p className="text-sm font-bold uppercase tracking-[0.1em]">Kigamboni, TZ</p>
                   </div>
                   <h3 className="text-5xl font-bold text-white mb-1">{weather.temp}°C</h3>
                   <p className="text-xl text-[var(--primary)] font-medium">{weather.cond} Skies</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Floating Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-white/40 text-xs font-bold uppercase tracking-[0.3em]">Discover More</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* Experience Preview Section */}
      <section className="section bg-[var(--bg-color)] relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--primary)]/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-[40px] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
                <img 
                  src="https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?auto=format&fit=crop&q=80&w=1200" 
                  alt="Beach Vibes" 
                  className="rounded-[32px] shadow-2xl relative z-10 w-full object-cover h-[600px]"
                />
                <div className="absolute bottom-8 left-8 right-8 glass p-8 rounded-2xl z-20 backdrop-blur-2xl border-white/10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white font-bold text-lg mb-2">Private Beachfront</p>
                  <p className="text-white/70 text-sm">Exclusive access to the most pristine shores of Dar es Salaam.</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <span className="text-[var(--primary)] font-bold uppercase tracking-[0.2em] mb-6 inline-block">Refined Relaxation</span>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">Elevating The <br /> <span className="text-gradient">Beach Lifestyle</span></h2>
              <p className="text-lg text-[var(--text-muted)] mb-12 leading-relaxed">
                Nestled along the serene coastline of Kigamboni, Kwatunza Beach Experience is a sanctuary designed for those who seek the extraordinary. We blend contemporary luxury with the raw beauty of the Indian Ocean.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {[
                  { icon: <Star />, color: "text-amber-400", title: "Bespoke Service", desc: "Tailored to your needs" },
                  { icon: <Calendar />, color: "text-blue-400", title: "Elite Events", desc: "Unforgettable moments" },
                  { icon: <Music />, color: "text-rose-400", title: "Live Rhythms", desc: "Curated soundscapes" },
                  { icon: <Coffee />, color: "text-emerald-400", title: "Gourmet Coast", desc: "Exquisite culinary art" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className={`p-4 glass rounded-2xl h-fit ${item.color} group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link to="/about" className="group font-bold text-[var(--primary)] flex items-center gap-3 text-lg">
                Discover Our Heritage <ArrowRight size={20} className="group-hover:translate-x-2 transition-all" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collections Section */}
      <section className="section bg-[#0a121e]">
         <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <span className="text-[var(--secondary)] font-bold uppercase tracking-[0.2em] mb-4 inline-block">Curated Spaces</span>
                <h2 className="text-5xl font-bold">Unforgettable <span className="text-gradient-ocean">Environments</span></h2>
              </div>
              <Link to="/gallery" className="btn-glass px-8">View Full Gallery</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'The Sunset Lounge', desc: 'Crafted cocktails under the golden hour.', img: 'https://images.unsplash.com/photo-1541410945376-a7872f5038fc?auto=format&fit=crop&q=80&w=800' },
                { title: 'Signature Dining', desc: 'Freshly caught delicacies by the shore.', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
                { title: 'Private Cabanas', desc: 'The ultimate sanctuary of sea-side privacy.', img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800' }
              ].map((item, index) => (
                <motion.div 
                   key={index}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.2 }}
                   className="overflow-hidden rounded-[32px] group relative h-[550px] cursor-pointer shadow-2xl"
                >
                   <img src={item.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={item.title}/>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-10 flex flex-col justify-end">
                      <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-[var(--primary)] transition-colors">{item.title}</h3>
                      <p className="text-gray-300 text-lg mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">{item.desc}</p>
                      <div className="w-12 h-[2px] bg-[var(--primary)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                   </div>
                </motion.div>
              ))}
            </div>
         </div>
      </section>

      {/* Luxury CTA Section */}
      <section className="section overflow-hidden">
          <div className="container">
              <div className="glass-card p-16 md:p-32 relative overflow-hidden text-center rounded-[60px]">
                  <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--primary)]/20 rounded-full blur-[150px] -mr-[300px] -mt-[300px]"></div>
                  <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--secondary)]/10 rounded-full blur-[120px] -ml-[200px] -mb-[200px]"></div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                  >
                    <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-tight">Ready to escape <br /> the ordinary?</h2>
                    <p className="text-xl md:text-2xl text-[var(--text-muted)] mb-16 max-w-3xl mx-auto leading-relaxed">
                      Join the elite circle of travelers who have discovered Dar es Salaam's hidden coastal jewel.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                      <Link to="/booking" className="btn-primary py-6 px-16 text-xl shadow-2xl shadow-orange-500/40">
                        Secure Your Sanctuary
                      </Link>
                      <Link to="/contact" className="btn-glass py-6 px-16 text-xl">
                        Inquire Now
                      </Link>
                    </div>
                  </motion.div>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
