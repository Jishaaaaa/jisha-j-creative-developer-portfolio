import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Briefcase, 
  Code2, 
  Check, 
  ArrowRight, 
  MapPin, 
  Layers, 
  Compass, 
  Brain
} from 'lucide-react';
import { Card3D } from './Card3D';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CareerOpportunitiesSectionProps {
  onOpenResume: () => void;
}

export const CareerOpportunitiesSection: React.FC<CareerOpportunitiesSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="opportunities" className="py-8 sm:py-10 relative overflow-hidden bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Tag */}
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
            01 / CAREER DIRECTION & OPPORTUNITIES
          </span>
          <div className="h-px w-12 bg-[#2E313C]" />
        </div>

        {/* Section Title & Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start mb-5 sm:mb-6">
          <div className="lg:col-span-8">
            <h2 className="font-display font-black text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-[#F4F0E8] tracking-tight leading-[0.98]">
              WHAT I'M LOOKING FOR
            </h2>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#161820] border border-[#2B2E3A] text-xs font-mono text-[#DDD1C0] mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5C6B4E]" />
              <span>Open to Full-Time Job Opportunities, Internships & Graduate Positions</span>
            </div>
          </div>

          <div className="lg:col-span-4 text-[#A8A196] text-xs sm:text-sm leading-relaxed p-4 rounded-xl bg-[#14161B] border border-[#23262F]">
            <p>
              {PORTFOLIO_DATA.careerDirection.intro}
            </p>
          </div>
        </div>

        {/* Two-Track Dual Focus Grid with Editorial Asymmetric Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-5 sm:mb-6">
          {PORTFOLIO_DATA.careerDirection.tracks.map((track, idx) => (
            <Card3D key={idx} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-6 sm:p-8 rounded-2xl bg-[#14161C]/85 backdrop-blur-xl border border-[#262832] hover:border-[#C75D38]/80 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden h-full"
              >
                {/* Subtle top hairline marker */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  idx === 0 ? 'bg-[#C75D38]' : 'bg-[#5C6B4E]'
                }`} />

                <div className="space-y-4 pt-1">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded ${
                      idx === 0
                        ? 'bg-[#1F1915] text-[#C75D38] border border-[#3D251B]'
                        : 'bg-[#181D17] text-[#7E8F70] border border-[#2A3626]'
                    }`}>
                      Track 0{idx + 1} • {track.badge}
                    </span>
                    <span className="font-mono text-[10px] text-[#7A7368]">
                      Active Focus
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F4F0E8] group-hover:text-[#C75D38] transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A8A196] leading-relaxed mt-2">
                      {track.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A7368] font-bold block mb-2.5">
                      Core Value & Practical Foundations
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {track.competencies.map((comp, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-2.5 rounded-xl bg-[#0E1013] border border-[#1E2028] flex items-start gap-2"
                        >
                          <Check className="w-3.5 h-3.5 text-[#5C6B4E] shrink-0 mt-0.5" />
                          <span className="text-xs text-[#DDD1C0] font-medium leading-tight">
                            {comp}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#1F2129] flex items-center justify-between">
                  <span className="font-mono text-xs text-[#8E877D] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#5C6B4E]" />
                    <span>Open across India</span>
                  </span>

                  <a
                    href="#contact"
                    className="px-4 py-2 rounded-lg bg-[#1A1D24] hover:bg-[#C75D38] hover:text-white text-xs font-mono text-[#DDD1C0] font-bold transition-all flex items-center gap-1.5"
                  >
                    <span>Discuss Role</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>

        {/* 3 Core Professional Pillars with Clean Rectangular Framing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {PORTFOLIO_DATA.careerDirection.keyStrengths.map((strength, sIdx) => (
            <div
              key={sIdx}
              className="p-4 sm:p-5 rounded-xl bg-[#121419] border border-[#22242D] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C4B49E]">
                    Pillar 0{sIdx + 1}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C75D38]" />
                </div>
                <h4 className="font-display font-bold text-base sm:text-lg text-[#F4F0E8] mb-2">
                  {strength.title}
                </h4>
                <p className="text-xs text-[#A8A196] leading-relaxed">
                  {strength.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
