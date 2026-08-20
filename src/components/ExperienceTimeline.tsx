import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Calendar, 
  MapPin, 
  Check, 
  Trophy, 
  Users, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-8 sm:py-10 relative bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-6 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
                05 / EXPERIENCE & LEADERSHIP
              </span>
              <div className="h-px w-12 bg-[#2E313C]" />
            </div>
            <h2 className="font-display font-black text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-[#F4F0E8] tracking-tight">
              Industrial Timeline
            </h2>
          </div>

          <p className="text-[#A8A196] font-mono text-xs sm:text-sm max-w-md bg-[#13151A] p-3 rounded-xl border border-[#22242E]">
            Direct hands-on engineering internship supplemented by campus leadership and departmental coordination.
          </p>
        </div>

        {/* Numbered Editorial Timeline with Fine Hairlines */}
        <div className="space-y-4">
          {PORTFOLIO_DATA.experience.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-4 sm:p-6 rounded-xl bg-[#13151A] border border-[#22242E] hover:border-[#383B48] transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Large Dates & Numbered Milestone */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl sm:text-3xl font-black text-[#C75D38]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-xs text-[#5C6B4E] uppercase font-bold px-2.5 py-0.5 rounded bg-[#181D17] border border-[#2B3828]">
                      {item.type}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-[#F4F0E8]">
                      {item.company}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#C4B49E] mt-0.5">
                      {item.role}
                    </p>
                  </div>

                  <div className="space-y-1 font-mono text-xs text-[#8E877D]">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C75D38]" />
                      <span>{item.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#5C6B4E]" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Detailed Responsibilities & Technologies */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A7368] font-bold block">
                      Key Deliverables & Responsibilities
                    </span>
                    <div className="space-y-2">
                      {item.responsibilities.map((resp, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#DDD1C0] leading-relaxed p-2.5 rounded-xl bg-[#0E1013] border border-[#1E2028]"
                        >
                          <Check className="w-4 h-4 text-[#5C6B4E] shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#7A7368]">Technologies Applied:</span>
                    {item.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-[#181A20] font-mono text-xs text-[#C4B49E] border border-[#282B34]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Campus Leadership & Volunteer Initiatives */}
        <div className="mt-5 sm:mt-6">
          <h3 className="font-display font-bold text-lg text-[#F4F0E8] mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#5C6B4E]" />
            <span>Leadership, Volunteering & Athletics</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {PORTFOLIO_DATA.leadershipAndVolunteering.map((item, vIdx) => (
              <div
                key={vIdx}
                className="p-4 sm:p-5 rounded-xl bg-[#13151A] border border-[#22242E] space-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#7A7368] mb-1">
                    <span className="text-[#C75D38] font-bold">0{vIdx + 1}</span>
                    <span>{item.year}</span>
                  </div>
                  <h4 className="font-display font-bold text-base text-[#F4F0E8]">
                    {item.title}
                  </h4>
                  <p className="font-mono text-xs text-[#5C6B4E] font-medium mt-0.5">
                    {item.organization}
                  </p>
                  <p className="text-xs text-[#A8A196] leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
