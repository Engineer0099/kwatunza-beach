import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Calendar, Music, Coffee, Sun as WeatherSun, CloudRain } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [weather] = useState({ temp: 31, cond: 'Sunny' });
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center px-6 overflow-hidden">
        {/* Background Image / Placeholder Video */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=2000" 
            alt="Beach Sunset" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Kwatunza Beach <br/>
              <span className="text-gradient">Experience</span> 
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Where the Indian Ocean meets luxury. Discover the finest beach lounge, exquisite dining, and unforgettable sunset vibes in Dar es Salaam.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/booking" className="px-8 py-4 rounded-xl bg-[var(--primary)] text-white font-bold text-lg hover:bg-[var(--primary-hover)] transition-all flex items-center gap-2 transform hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20">
                Book Now <ArrowRight size={20} />
              </Link>
              <Link to="/gallery" className="px-8 py-4 rounded-xl glass text-white font-bold text-lg hover:bg-white/10 transition-all border-white/20 backdrop-blur-md transform hover:scale-105 active:scale-95">
                Explore Gallery
              </Link>
            </div>
          </motion.div>

          {/* Weather Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="glass p-8 rounded-[32px] border-white/10 hidden lg:block"
          >
             <div className="flex items-center gap-6">
                <div className="p-4 bg-orange-400/20 text-orange-400 rounded-2xl">
                   <WeatherSun size={40} />
                </div>
                <div>
                   <p className="text-white/60 text-sm font-bold uppercase tracking-widest">Kigamboni</p>
                   <h3 className="text-4xl font-bold text-white">{weather.temp}°C</h3>
                   <p className="text-white/80">{weather.cond}</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/50 text-sm font-medium uppercase tracking-widest">Scroll Down</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
        </div>
      </section>

      {/* About Experience Preview */}
      <section className="section bg-[var(--bg-color)]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?auto=format&fit=crop&q=80&w=800" 
                  alt="Beach Vibes" 
                  className="rounded-3xl shadow-2xl relative z-10"
                />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--primary)] rounded-full blur-3xl opacity-30"></div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[var(--secondary)] rounded-full blur-3xl opacity-20"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-[var(--primary)] font-bold uppercase tracking-widest mb-4 inline-block">THE EXPERIENCE</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">More Than Just a Beach</h2>
              <p className="text-[var(--text-muted)] text-lg mb-8 leading-relaxed">
                Nestled along the pristine shores of Kigamboni, Kwatunza Beach Experience offers a curated escape for those who seek luxury in simplicity. From our private cabanas to our signature sunset cocktails, every detail is designed to soothe your soul.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 glass rounded-lg text-[var(--secondary)]">
                    <Star size={20} />
                  </div>
                  <span className="font-medium">Premium Service</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 glass rounded-lg text-[var(--primary)]">
                    <Calendar size={20} />
                  </div>
                  <span className="font-medium">Curated Events</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 glass rounded-lg text-red-400">
                    <Music size={20} />
                  </div>
                  <span className="font-medium">Live Music</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 glass rounded-lg text-emerald-400">
                    <Coffee size={20} />
                  </div>
                  <span className="font-medium">Exotic Dining</span>
                </div>
              </div>
              <Link to="/about" className="font-bold text-[var(--primary)] flex items-center gap-2 hover:translate-x-2 transition-transform">
                Discover Our Story <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories / Services Grid */}
      <section className="section glass-card mx-6 my-20">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Curated Offerings</h2>
              <p className="text-[var(--text-muted)] max-w-2xl mx-auto">Discover our range of services tailored to provide you with the ultimate beach experience.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Sunset Lounge', desc: 'Sip on handcrafted cocktails as the sun dips below the horizon.', img: 'https://images.unsplash.com/photo-1541410945376-a7872f5038fc?auto=format&fit=crop&q=80&w=600' },
                { title: 'Fine Dining', desc: 'Indulge in fresh seafood and local delicacies by the shore.', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600' },
                { title: 'Private Events', desc: 'Host your special occasions with a stunning beach backdrop.', img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=600' }
              ].map((item, index) => (
                <motion.div 
                   key={index}
                   whileHover={{ y: -10 }}
                   className="overflow-hidden rounded-2xl group relative h-[400px]"
                >
                   <img src={item.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={item.title}/>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                      <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-300 text-sm">{item.desc}</p>
                   </div>
                </motion.div>
              ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="section container mx-auto text-center px-6">
          <div className="glass rounded-[40px] p-16 md:p-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)] rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to escape the <br/> ordinary?</h2>
                <p className="text-xl text-[var(--text-muted)] mb-12 max-w-2xl mx-auto">Book your table or event space today and join us for an experience you'll never forget.</p>
                <Link to="/booking" className="px-12 py-5 rounded-2xl bg-[var(--primary)] text-white font-bold text-xl hover:scale-105 transition-transform inline-block shadow-2xl">
                  Secure Your Spot
                </Link>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
