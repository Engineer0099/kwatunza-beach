import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Share2, Heart } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { id: 1, category: 'sunset', url: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=1200', title: 'The Golden Hour Retreat' },
    { id: 2, category: 'food', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200', title: 'Coastal Culinary Art' },
    { id: 3, category: 'events', url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=1200', title: 'Elite Sunset Soiree' },
    { id: 4, category: 'sunset', url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=1200', title: 'Oceanfront Sanctuary' },
    { id: 5, category: 'food', url: 'https://images.unsplash.com/photo-1541410945376-a7872f5038fc?auto=format&fit=crop&q=80&w=1200', title: 'Signature Sea Cocktails' },
    { id: 6, category: 'events', url: 'https://images.unsplash.com/photo-1520483844508-854c9afefd9a?auto=format&fit=crop&q=80&w=1200', title: 'Bespoke Coastal Weddings' },
    { id: 7, category: 'sunset', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200', title: 'The Serene Shoreline' },
    { id: 8, category: 'food', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200', title: 'Chef\'s Masterpiece' },
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pb-32 min-h-screen">
      <div className="container">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[var(--primary)] font-bold uppercase tracking-[0.2em] mb-4 inline-block"
          >
            Visual Chronicles
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-bold mb-8 font-display"
          >
            Kwatunza <span className="text-gradient">Gallery</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-16"
          >
            Immerse yourself in the moments that define the premium Kwatunza experience.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mb-20"
          >
            {['all', 'sunset', 'food', 'events'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all duration-500 border ${
                  filter === cat 
                    ? 'bg-[var(--primary)] border-[var(--primary)] text-white shadow-xl shadow-orange-500/20' 
                    : 'glass border-white/5 hover:border-white/20 text-white/70 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="group relative rounded-[32px] overflow-hidden cursor-none shadow-2xl"
                onClick={() => setSelectedImg(img)}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[var(--primary)] text-xs font-bold uppercase tracking-widest mb-2 block">{img.category}</span>
                      <h3 className="text-xl font-bold text-white leading-tight">{img.title}</h3>
                    </div>
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
                      <Maximize2 size={20} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Luxury Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[var(--bg-color)]/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-8 right-8 text-white p-4 glass hover:bg-white/10 rounded-3xl transition-all">
              <X size={32} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="max-w-6xl w-full flex flex-col lg:flex-row gap-10 items-center"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex-1 relative group">
                <img 
                  src={selectedImg.url} 
                  alt={selectedImg.title} 
                  className="w-full h-auto max-h-[75vh] object-contain rounded-[40px] shadow-[0_0_100px_rgba(0,0,0,0.5)]" 
                />
              </div>
              
              <div className="w-full lg:w-80 space-y-8">
                <div className="glass-card p-8">
                  <span className="text-[var(--primary)] text-xs font-bold uppercase tracking-[0.2em] mb-3 block">{selectedImg.category}</span>
                  <h3 className="text-3xl font-bold text-white mb-6 font-display">{selectedImg.title}</h3>
                  <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-8">
                    Captured at Kwatunza Beach Experience, Kigamboni. This moment reflects our commitment to coastal luxury.
                  </p>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 py-4 glass rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                      <Heart size={18} /> Like
                    </button>
                    <button className="flex-1 py-4 glass rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                      <Share2 size={18} /> Share
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
