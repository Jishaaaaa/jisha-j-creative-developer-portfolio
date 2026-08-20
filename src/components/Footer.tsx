import React from 'react';
import { ArrowUp, MapPin, Check, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08090A]/80 backdrop-blur-md text-[#8E877D] border-t border-[#1C1E24] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#181A20]">
          {/* Brand & Subtitle */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-xl text-[#F4F0E8] tracking-tight">
                JISHA J
              </span>
              <span className="px-2 py-0.5 rounded bg-[#13151A] border border-[#22242E] font-mono text-[10px] text-[#C4B49E]">
                MCA '27
              </span>
            </div>
            <p className="font-mono text-xs text-[#7A7368]">
              Software Developer & Candidate • Bengaluru, India (Open Pan India)
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <a href="#opportunities" className="hover:text-[#F4F0E8] transition-colors">
              Opportunities
            </a>
            <a href="#about" className="hover:text-[#F4F0E8] transition-colors">
              Profile
            </a>
            <a href="#skills" className="hover:text-[#F4F0E8] transition-colors">
              Stack
            </a>
            <a href="#projects" className="hover:text-[#F4F0E8] transition-colors">
              Works
            </a>
            <a href="#experience" className="hover:text-[#F4F0E8] transition-colors">
              Timeline
            </a>
            <a href="#contact" className="hover:text-[#F4F0E8] transition-colors">
              Contact
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="self-start md:self-auto p-2.5 rounded-xl bg-[#13151A] hover:bg-[#1E2028] border border-[#22242E] text-[#DDD1C0] hover:text-[#F4F0E8] transition-colors flex items-center gap-2 text-xs font-mono"
            title="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom copyright & Verification badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#6B655D]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5C6B4E]" />
            <span>Curriculum Vitae & Portfolio Archive • 2026</span>
          </div>

          <div className="flex items-center gap-1.5 text-[#8E877D]">
            <Check className="w-3.5 h-3.5 text-[#5C6B4E]" />
            <span>Single Source of Truth Verified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
