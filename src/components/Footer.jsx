import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass border-t mt-auto pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-gradient mb-4 inline-block">
              KWATUNZA
            </Link>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Experience the ultimate blend of luxury, relaxation, and the vibrant African beach culture at Kwatunza.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">Our Story</Link></li>
              <li><Link to="/gallery" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">Gallery</Link></li>
              <li><Link to="/events" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">Upcoming Events</Link></li>
              <li><Link to="/booking" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">Make a Booking</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-[var(--text-muted)]">
                <MapPin size={20} className="text-[var(--primary)] shrink-0" />
                <span>Kigamboni, Dar es Salaam, Tanzania</span>
              </li>
              <li className="flex items-center space-x-3 text-[var(--text-muted)]">
                <Phone size={20} className="text-[var(--primary)] shrink-0" />
                <span>+255 123 456 789</span>
              </li>
              <li className="flex items-center space-x-3 text-[var(--text-muted)]">
                <Mail size={20} className="text-[var(--primary)] shrink-0" />
                <span>info@kwatunza.com</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-3 glass rounded-full hover:bg-[var(--primary)] transition-all">
                <Shield size={20} />
              </a>
              <a href="#" className="p-3 glass rounded-full hover:bg-[var(--primary)] transition-all">
                <Shield size={20} />
              </a>
              <a href="#" className="p-3 glass rounded-full hover:bg-[var(--primary)] transition-all">
                <Shield size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--glass-border)] text-center">
          <p className="text-[var(--text-muted)] text-sm">
            © {new Date().getFullYear()} Kwatunza Beach Experience. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
