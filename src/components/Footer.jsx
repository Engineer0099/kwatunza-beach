import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[var(--surface)] pt-32 pb-16 relative overflow-hidden border-t border-[var(--glass-border)] transition-colors duration-500">
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[var(--primary)]/5 rounded-full blur-[150px] -mb-64"></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-10">
            <Link to="/" className="text-4xl font-bold tracking-tighter group flex items-center gap-4">
              <div className="w-12 h-12 bg-[var(--primary)] rounded-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center text-white italic font-serif text-2xl">K</div>
              <span className="text-[var(--text-color)] font-display">KWATUNZA</span>
            </Link>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed max-w-md">
              Crafting premium coastal experiences where luxury meets the untamed beauty of the Indian Ocean. Your sanctuary in Kigamboni awaits.
            </p>
            <div className="flex gap-4">
              {[FaInstagram, FaFacebook, FaTwitter, FaYoutube].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--primary)] hover:border-[var(--primary)]/30 transition-all duration-500 hover:-translate-y-2 shadow-xl"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-xl font-bold text-[var(--text-color)] font-display">The Estate</h4>
            <div className="flex flex-col gap-6">
              {['Home', 'About Us', 'Gallery', 'Experiences', 'Elite Booking'].map((link) => (
                <Link 
                  key={link} 
                  to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '')}`} 
                  className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors flex items-center gap-3 group"
                >
                  <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  <span className="font-medium">{link}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-xl font-bold text-[var(--text-color)] font-display">Concierge</h4>
            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="p-4 glass rounded-2xl text-[var(--primary)] group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                   <p className="text-white font-bold mb-1">Kigamboni Front</p>
                   <p className="text-sm text-[var(--text-muted)]">Dar es Salaam, Tanzania</p>
                </div>
              </div>
              <div className="flex gap-6 items-start group">
                <div className="p-4 glass rounded-2xl text-[var(--secondary)] group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                   <p className="text-white font-bold mb-1">+255 123 456 789</p>
                   <p className="text-sm text-[var(--text-muted)]">Available 24/7 for Members</p>
                </div>
              </div>
              <div className="flex gap-6 items-start group">
                <div className="p-4 glass rounded-2xl text-emerald-400 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                   <p className="text-white font-bold mb-1">concierge@kwatunza.com</p>
                   <p className="text-sm text-[var(--text-muted)]">Response within 2 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[var(--text-muted)] text-xs font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Kwatunza Beach Experience. All Rights Reserved.
          </p>
          <div className="flex gap-10">
            {['Privacy Policy', 'Terms of Service', 'Cookie Management'].map(item => (
              <a key={item} href="#" className="text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors text-[10px] font-bold uppercase tracking-widest">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
