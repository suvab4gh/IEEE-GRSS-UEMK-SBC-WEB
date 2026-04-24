import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { logos } from '../lib/logos';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/events', label: 'Events' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/timeline', label: 'Timeline' },
  { path: '/team', label: 'Team' },
  { path: '/contact', label: 'Contact' },
];

const ResilientLogo = ({ src, alt, fallbackText, className, fallbackClassName }: { src: string, alt: string, fallbackText: string, className?: string, fallbackClassName?: string }) => {
  const [error, setError] = useState(false);
  
  if (error || !src) {
    return <span className={cn("text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded select-none cursor-default", fallbackClassName || "text-white/70 bg-white/10")}>{fallbackText}</span>;
  }
  
  return <img src={src} alt={alt} className={cn("object-contain select-none", className)} onError={() => setError(true)} />;
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 pointer-events-none',
        scrolled ? 'py-4' : 'py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass pointer-events-auto rounded-full px-6 flex items-center justify-between h-16 shadow-[0_0_20px_rgba(0,0,0,0.2)]">
          {/* Left: Main Brand Logo / Identity */}
          <div className="flex items-center gap-2">
            <ResilientLogo 
              src={logos.ieee} 
              alt="IEEE Logo" 
              fallbackText="IEEE" 
              className="h-6 sm:h-7 w-auto"
            />
            <div className="w-px h-6 bg-white/20 hidden sm:block mx-1"></div>
            <span className="font-display font-semibold text-lg sm:text-xl tracking-tight text-white uppercase mt-0.5">
              GRSS <span className="text-brand-cyan ml-1">UEMK SBC</span>
            </span>
          </div>

          {/* Right: Desktop Links & Logos */}
          <div className="hidden lg:flex items-center gap-1">
            <div className="flex items-center gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'px-4 py-2 rounded-full text-sm font-medium transition-colors relative',
                      isActive ? 'text-brand-cyan' : 'text-slate-300 hover:text-white hover:bg-white/5'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 border border-brand-cyan/50 rounded-full"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-2 p-4 glass pointer-events-auto rounded-2xl lg:hidden flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-3 rounded-xl text-base font-medium transition-colors text-center',
                    isActive ? 'bg-brand-cyan/10 text-brand-cyan' : 'text-slate-300 hover:bg-white/5'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
