import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, role } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Events', path: '/events' },
    { name: 'Booking', path: '/booking' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        (scrolled || !isHome) 
          ? "py-4 bg-[var(--bg-color)]/80 backdrop-blur-2xl border-b border-[var(--glass-border)] shadow-2xl" 
          : "py-8 bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="text-3xl font-bold tracking-tighter group flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--primary)] rounded-xl rotate-12 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center text-white italic font-serif">K</div>
          <span className={cn(
            "font-display hidden sm:inline-block transition-colors duration-500",
            (scrolled || !isHome) ? "text-[var(--text-color)]" : "text-white"
          )}>KWATUNZA</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "relative text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300",
                  location.pathname === link.path 
                    ? "text-[var(--primary)]" 
                    : (scrolled || !isHome) 
                      ? "text-[var(--text-color)]/70 hover:text-[var(--primary)]" 
                      : "text-white/70 hover:text-white"
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]"
                  />
                )}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-6 border-l border-white/10 pl-10">
            <button 
              onClick={toggleTheme} 
              className={cn(
                "p-3 glass rounded-2xl hover:bg-[var(--primary)]/10 transition-colors",
                (scrolled || !isHome) ? "text-[var(--text-color)]" : "text-white"
              )}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  to={role === 'admin' ? '/admin' : '/dashboard'} 
                  className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:border-[var(--primary)]/50 transition-colors overflow-hidden"
                >
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.$id}`} 
                    alt="User" 
                    className="w-full h-full object-cover"
                  />
                </Link>
                <button 
                  onClick={logout} 
                  className="p-3 glass rounded-2xl text-red-400 hover:bg-red-500/10 transition-colors"
                  aria-label="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary py-3 px-8 text-sm uppercase tracking-widest">
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className={cn(
                "p-3 glass rounded-xl transition-colors",
                (scrolled || !isHome) ? "text-[var(--text-color)]" : "text-white"
              )}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={cn(
                "p-3 glass rounded-xl transition-colors",
                (scrolled || !isHome) ? "text-[var(--text-color)]" : "text-white"
              )}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-white/5 overflow-hidden"
          >
            <div className="container py-10 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-2xl font-display transition-all",
                    location.pathname === link.path ? "text-[var(--primary)] pl-4" : "text-white/70"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
                {user ? (
                  <div className="flex items-center justify-between">
                    <Link 
                      to={role === 'admin' ? '/admin' : '/dashboard'} 
                      className="flex items-center gap-4"
                      onClick={() => setIsOpen(false)}
                    >
                      <User size={24} className="text-[var(--primary)]" /> 
                      <span className="text-xl font-medium">Dashboard</span>
                    </Link>
                    <button 
                      onClick={() => { logout(); setIsOpen(false); }} 
                      className="text-red-400 font-bold"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    className="w-full text-center py-5 rounded-2xl bg-[var(--primary)] text-white font-bold text-xl"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
