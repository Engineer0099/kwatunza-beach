import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { id: 1, category: 'sunset', url: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=800', title: 'Sunset Vibes' },
    { id: 2, category: 'food', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800', title: 'Grilled Seafood' },
    { id: 3, category: 'events', url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800', title: 'Beach Party' },
    { id: 4, category: 'sunset', url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800', title: 'Ocean Front' },
    { id: 5, category: 'food', url: 'https://images.unsplash.com/photo-1541410945376-a7872f5038fc?auto=format&fit=crop&q=80&w=800', title: 'Signature Cocktails' },
    { id: 6, category: 'events', url: 'https://images.unsplash.com/photo-1520483844508-854c9afefd9a?auto=format&fit=crop&q=80&w=800', title: 'Wedding Setup' },
    { id: 7, category: 'sunset', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800', title: 'Golden Hour' },
    { id: 8, category: 'food', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', title: 'Chef Special' },
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Visual <span className="text-gradient">Journey</span></h1>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto mb-10">Explore the moments that make Kwatunza a world-class destination.</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['all', 'sunset', 'food', 'events'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  filter === cat ? 'bg-[var(--primary)] text-white' : 'glass hover:bg-white/10'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
                onClick={() => setSelectedImg(img)}
              >
                <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Maximize2 className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-lg flex items-center justify-center p-6"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-10 right-10 text-white p-2 glass hover:bg-white/20 rounded-full">
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-5xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImg.url} alt={selectedImg.title} className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl" />
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedImg.title}</h3>
                <span className="text-[var(--primary)] uppercase tracking-widest text-sm font-bold">{selectedImg.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
