import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Calendar, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-8 sm:py-10 relative bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-6 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
                06 / ACADEMIC BACKGROUND
              </span>
              <div className="h-px w-12 bg-[#2E313C]" />
            </div>
            <h2 className="font-display font-black text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-[#F4F0E8] tracking-tight">
              Formal Education
            </h2>
          </div>

          <p className="text-[#A8A196] font-mono text-xs sm:text-sm max-w-md bg-[#13151A] p-3 rounded-xl border border-[#22242E]">
            Continuous academic progression with consistent distinction across Computer Applications and foundational studies.
          </p>
        </div>

        {/* 4 Academic Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {PORTFOLIO_DATA.education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-4 sm:p-5 rounded-xl bg-[#13151A] border border-[#22242E] flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-[#1E2028]">
                  <span className="font-mono text-lg font-black text-[#C75D38]">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs text-[#DDD1C0] font-bold px-2 py-0.5 rounded bg-[#181A20] border border-[#282B34]">
                    {edu.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-[#F4F0E8] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="font-mono text-xs text-[#5C6B4E] font-medium mt-1">
                    {edu.institution}
                  </p>
                </div>

                {edu.details && (
                  <p className="text-xs text-[#8E877D] leading-relaxed">
                    {edu.details}
                  </p>
                )}
              </div>

              <div className="pt-4 mt-5 border-t border-[#1C1E25] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#7A7368]">Aggregate Score</span>
                <span className="font-display font-black text-sm text-[#F4F0E8] px-2.5 py-1 rounded bg-[#0E1013] border border-[#20222A]">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
