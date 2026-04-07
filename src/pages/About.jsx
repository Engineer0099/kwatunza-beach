import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <span className="text-[var(--primary)] font-bold uppercase tracking-widest mb-4 inline-block">OUR STORY</span>
          <h1 className="text-5xl md:text-6xl font-bold mb-8">The Kwatunza <span className="text-gradient">Legacy</span></h1>
          <p className="text-xl text-[var(--text-muted)] leading-relaxed">
            Born from a passion for nature and hospitality, Kwatunza Beach Experience was founded on the idea that the best moments in life are spent by the water, surrounded by good company and great vibes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
            <p className="text-[var(--text-muted)] text-lg mb-6 leading-relaxed">
              To be the premier beach destination in East Africa, recognized for our commitment to sustainable luxury and authentic coastal experiences. We aim to create a sanctuary where every guest feels a deep connection to the ocean.
            </p>
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              To provide unparalleled service and a vibrant atmosphere that celebrates the beauty of Tanzanian culture and coastline. We strive to exceed expectations through innovation, hospitality, and environmental stewardship.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
             <img src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 w-full object-cover shadow-lg" alt="About 1"/>
             <img src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 w-full object-cover shadow-lg mt-12" alt="About 2"/>
             <img src="https://images.unsplash.com/photo-1520483844508-854c9afefd9a?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 w-full object-cover shadow-lg -mt-12" alt="About 3"/>
             <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 w-full object-cover shadow-lg" alt="About 4"/>
          </motion.div>
        </div>

        <section className="glass rounded-3xl p-12 md:p-20">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <div>
                <h3 className="text-5xl font-bold text-[var(--primary)] mb-2">10+</h3>
                <p className="text-[var(--text-muted)] font-medium">Years of Vibes</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-[var(--secondary)] mb-2">50k+</h3>
                <p className="text-[var(--text-muted)] font-medium">Happy Guests</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-emerald-400 mb-2">200+</h3>
                <p className="text-[var(--text-muted)] font-medium">Events Hosted</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-red-400 mb-2">15+</h3>
                <p className="text-[var(--text-muted)] font-medium">Awards Won</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default About;
