import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Terminal, 
  Menu, 
  X, 
  ArrowUpRight,
  Sparkles,
  MapPin
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PORTRAIT_IMAGE } from '../assets/portraitBase64';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Opportunities', href: '#opportunities' },
    { name: 'Profile', href: '#about' },
    { name: 'Stack', href: '#skills' },
    { name: 'Works', href: '#projects' },
    { name: 'Timeline', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4 transition-all duration-300"
      >
        <div
          className={`max-w-7xl mx-auto rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 flex items-center justify-between border ${
            isScrolled
              ? 'bg-[#0E1013]/90 backdrop-blur-md border-[#23262D] shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
              : 'bg-[#0E1013]/60 backdrop-blur-sm border-[#1F2127]'
          }`}
        >
          {/* Brand Mark — Editorial Monogram + Identity */}
          <a
            href="#"
            data-cursor="TOP"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#181A1F] border border-[#2D3038] text-[#F4F0E8] flex items-center justify-center font-display font-black text-xs group-hover:border-[#C75D38] group-hover:text-[#C75D38] transition-colors shrink-0">
              JJ
            </div>
            
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-display font-black tracking-tight text-sm sm:text-base text-[#F4F0E8] group-hover:text-[#C75D38] transition-colors leading-none whitespace-nowrap">
                JISHA J
              </span>
              <span className="hidden min-[380px]:block font-mono text-[9px] uppercase tracking-widest text-[#8E877D] mt-0.5 whitespace-nowrap">
                Software Developer • MCA
              </span>
            </div>
          </a>

          {/* Center: Editorial "OPEN FOR JOBS" Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-md bg-[#16181D] border border-[#282B33]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C75D38]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#DDD1C0] font-bold">
              01 — OPEN FOR JOBS // 2026
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-[#A8A196] hover:text-[#F4F0E8] hover:bg-[#181A1F] transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Group: Functional Editorial Actions + Top Right Corner Photo Avatar */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenTerminal}
              data-cursor="CLI"
              className="px-3 py-1.5 rounded-lg bg-[#14161A] hover:bg-[#1D2026] border border-[#252830] text-[#A8A196] hover:text-[#F4F0E8] font-mono text-xs flex items-center gap-1.5 transition-colors"
              title="Open Terminal"
            >
              <Terminal className="w-3.5 h-3.5 text-[#C75D38]" />
              <span>CLI_</span>
            </button>

            <button
              onClick={onOpenResume}
              data-cursor="RESUME"
              className="px-4 py-1.5 rounded-lg bg-[#C75D38] hover:bg-[#B24E2B] text-[#F4F0E8] font-mono text-xs font-bold tracking-wide flex items-center gap-1.5 transition-all shadow-sm hover:scale-[1.02]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>RESUME →</span>
            </button>

            {/* TOP-RIGHT CORNER USER PHOTO AVATAR */}
            <div className="relative pl-1.5 border-l border-[#252830] flex items-center">
              <div
                data-cursor="PORTRAIT"
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#C75D38] shadow-[0_0_15px_rgba(199,93,56,0.4)] group cursor-pointer transition-transform hover:scale-105 shrink-0"
                title="Jisha J — Software Developer & MCA Candidate"
              >
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Jisha J"
                  className="w-full h-full object-cover object-top filter brightness-105 contrast-105"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#5C6B4E] border-2 border-[#0E1013]" title="Verified Candidate" />
            </div>
          </div>

          {/* Mobile Menu Toggle + Top-Right Photo Avatar */}
          <div className="flex sm:hidden items-center gap-1.5 shrink-0">
            {/* Top-Right Photo Avatar for Mobile */}
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#C75D38] shrink-0 shadow-md">
              <img
                src={PORTRAIT_IMAGE}
                alt="Jisha J"
                className="w-full h-full object-cover object-top filter brightness-105"
              />
            </div>

            <button
              onClick={onOpenResume}
              className="px-2.5 py-1.5 rounded-lg bg-[#C75D38] text-[#F4F0E8] font-mono text-xs font-bold"
            >
              RESUME
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#181A1F] border border-[#282B33] text-[#F4F0E8]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-3 top-20 z-40 p-5 rounded-2xl bg-[#0E1013] border border-[#23262D] shadow-2xl sm:hidden space-y-4 text-[#F4F0E8] max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#23262D]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C75D38]" />
                <span className="font-mono text-xs text-[#DDD1C0] font-bold">
                  OPEN FOR JOBS // 2026
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#8E877D]">
                Bengaluru, IN
              </span>
            </div>

            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-mono text-[#A8A196] hover:text-[#F4F0E8] hover:bg-[#181A1F] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5C6B4E]" />
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#23262D] grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="py-2.5 rounded-lg bg-[#16181D] border border-[#282B33] text-xs font-mono text-[#A8A196] flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-[#C75D38]" />
                <span>CLI Terminal</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="py-2.5 rounded-lg bg-[#C75D38] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Full Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
