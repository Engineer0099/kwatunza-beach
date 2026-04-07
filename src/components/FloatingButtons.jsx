import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

const FloatingButtons = () => {
  const whatsappNumber = "+255123456789"; 
  const phoneNumber = "+255123456789";

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col space-y-4">
      {/* WhatsApp Button */}
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
      >
        <MessageCircle size={30} fill="currentColor" />
      </motion.a>

      {/* Call Button */}
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`tel:${phoneNumber}`}
        className="w-14 h-14 bg-[var(--primary)] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[var(--primary-hover)] transition-colors"
      >
        <Phone size={24} fill="currentColor" />
      </motion.a>
    </div>
  );
};

export default FloatingButtons;
