import React from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Layers, 
  Database, 
  Wrench, 
  Check,
  Cpu
} from 'lucide-react';
import { Card3D } from './Card3D';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const categories = [
    {
      index: '01',
      title: 'Core Programming & Logic',
      icon: <Code className="w-4 h-4 text-[#C75D38]" />,
      skills: PORTFOLIO_DATA.skills.programming,
      accent: 'border-[#3D2218]',
      tag: 'Languages'
    },
    {
      index: '02',
      title: 'Web & Framework Architecture',
      icon: <Layers className="w-4 h-4 text-[#5C6B4E]" />,
      skills: PORTFOLIO_DATA.skills.webAndBackend,
      accent: 'border-[#243322]',
      tag: 'Frameworks'
    },
    {
      index: '03',
      title: 'Databases & Analytical Systems',
      icon: <Database className="w-4 h-4 text-[#C4B49E]" />,
      skills: PORTFOLIO_DATA.skills.databaseAndData,
      accent: 'border-[#38332A]',
      tag: 'Data Logic'
    },
    {
      index: '04',
      title: 'Engineering Methodologies & Tools',
      icon: <Wrench className="w-4 h-4 text-[#DDD1C0]" />,
      skills: PORTFOLIO_DATA.skills.engineeringAndTools,
      accent: 'border-[#2D3039]',
      tag: 'Methods'
    },
  ];

  return (
    <section id="skills" className="py-8 sm:py-10 relative bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-6 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
                03 / TECHNICAL PROFICIENCY
              </span>
              <div className="h-px w-12 bg-[#2E313C]" />
            </div>
            <h2 className="font-display font-black text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-[#F4F0E8] tracking-tight">
              Technical Stack & Systems
            </h2>
          </div>

          <p className="text-[#A8A196] font-mono text-xs sm:text-sm max-w-md bg-[#13151A] p-3 rounded-xl border border-[#22242E]">
            Typographic taxonomy derived strictly from industrial internship, academic projects, and verified coursework.
          </p>
        </div>

        {/* 4 Categorized Columns with Editorial Typographic Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, catIdx) => (
            <Card3D key={catIdx} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="p-4 sm:p-5 rounded-xl bg-[#13151A]/85 backdrop-blur-xl border border-[#22242E] flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  {/* Column Header */}
                  <div className="pb-3 border-b border-[#1E2028]">
                    <div className="flex items-center justify-between text-xs font-mono text-[#7A7368] mb-1">
                      <span>SECTION {cat.index}</span>
                      <span className="text-[#A8A196] font-bold">{cat.tag}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      {cat.icon}
                      <h3 className="font-display font-bold text-base text-[#F4F0E8]">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Typographic Skills Stack */}
                  <div className="space-y-3 pt-1">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-xl bg-[#0E1013] border border-[#1E2028] hover:border-[#3A3E4B] transition-colors group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-black text-sm text-[#F4F0E8] tracking-wide group-hover:text-[#C75D38] transition-colors break-words min-w-0">
                            {skill.name}
                          </span>
                          <span className={`font-mono text-[10px] px-2 py-0.5 rounded font-bold ${
                            skill.name.includes('Java')
                              ? 'bg-[#2A1D17] text-[#C75D38] border border-[#4D281C]'
                              : 'bg-[#181A20] text-[#8E877D]'
                          }`}>
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8E877D] mt-1 leading-snug font-sans">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column Footer */}
                <div className="pt-4 mt-5 border-t border-[#1C1E25] flex items-center justify-between text-[11px] font-mono text-[#6B655D]">
                  <span>{cat.skills.length} Competencies</span>
                  <span className="text-[#5C6B4E] font-bold flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
};
