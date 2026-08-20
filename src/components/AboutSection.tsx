import React from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Trophy, 
  Globe2, 
  Check, 
  Sparkles,
  Layers,
  Code2
} from 'lucide-react';
import { Card3D } from './Card3D';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: <GraduationCap className="w-5 h-5 text-[#C4B49E]" />,
      title: 'Academic Foundations',
      subtitle: 'MCA (Pursuing) & BCA (74%)',
      description:
        'Currently pursuing Master of Computer Applications at Kristu Jayanti University, building upon a strong Bachelor of Computer Applications foundation with 74% aggregate.',
      tag: 'Education',
    },
    {
      icon: <Briefcase className="w-5 h-5 text-[#5C6B4E]" />,
      title: 'Industrial Internship',
      subtitle: 'IGRA Company Python Intern',
      description:
        'Engineered responsive web applications, form validation architectures, and front-end user interfaces while collaborating in an agile team.',
      tag: 'Industrial Exp',
    },
    {
      icon: <Award className="w-5 h-5 text-[#C75D38]" />,
      title: '11+ Verified Credentials',
      subtitle: 'Security, ML, Agile & Cloud',
      description:
        'Certified across Cisco Cybersecurity, NPTEL Machine Learning with Python, Simplilearn Agile Engineering, Infosys, MongoDB, and Palo Alto Networks.',
      tag: 'Verified Stack',
    },
    {
      icon: <Trophy className="w-5 h-5 text-[#DDD1C0]" />,
      title: 'Leadership & Athletics',
      subtitle: 'SHELLS Coordinator & Athlete',
      description:
        'Served as Coordinator for the prestigious SHELLS university fest and won athletic honors, exemplifying discipline, teamwork, and stamina.',
      tag: 'Leadership',
    },
  ];

  return (
    <section id="about" className="py-8 sm:py-10 relative bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Tag */}
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
            02 / PROFILE & BACKGROUND
          </span>
          <div className="h-px w-12 bg-[#2E313C]" />
        </div>

        {/* Large Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start mb-5 sm:mb-6">
          <div className="lg:col-span-8">
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#F4F0E8] tracking-tight leading-[1.08]">
              Bridging <span className="text-[#C4B49E]">structured software</span>,{' '}
              <span className="text-[#5C6B4E]">analytical agility</span>, and disciplined execution.
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-2 text-[#A8A196] text-xs sm:text-sm leading-relaxed p-4 rounded-xl bg-[#121419] border border-[#22242D]">
            <p>
              I am an adaptable MCA candidate based in Bengaluru with core foundations in Python, SQL, HTML/CSS, PHP, Java (Intermediate), and full-stack software development.
            </p>
            <p>
              With strong communication, problem-solving, and collaboration capabilities, I am eager to apply my skills to organizational success while continuing to adapt to modern engineering workflows.
            </p>
          </div>
        </div>

        {/* 4 Core Pillars Grid with Clean Rectangular Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {pillars.map((pillar, idx) => (
            <Card3D key={idx} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-4 sm:p-5 rounded-xl bg-[#13151A]/85 backdrop-blur-xl border border-[#22242E] hover:border-[#C75D38]/70 transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#181A20] border border-[#2B2E38] flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#181A20] text-[#8E877D] border border-[#262830]">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-[#F4F0E8] mb-1">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-xs text-[#C4B49E] block mb-2">
                    {pillar.subtitle}
                  </span>
                  <p className="text-xs text-[#A8A196] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[#1C1E25] flex items-center justify-between text-[#6B655D] font-mono text-[11px]">
                  <span>Pillar 0{idx + 1}</span>
                  <span className="text-[#5C6B4E] font-bold flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>

        {/* Secondary Info Bento: Languages Known & Soft Skills */}
        <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4">
          {/* Languages Known (English, Tamil, Kannada, Hindi) */}
          <div className="md:col-span-6 p-4 sm:p-5 rounded-xl bg-[#13151A] border border-[#22242E]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#DDD1C0] font-bold flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[#C75D38]" />
                <span>Languages Known</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-[#181A20] font-mono text-[10px] text-[#8E877D]">
                4 Languages
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
              {PORTFOLIO_DATA.profile.languagesKnown.map((lang, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-[#0E1014] border border-[#20222A] flex flex-col justify-center min-h-[56px]"
                >
                  <span className="font-display font-bold text-xs sm:text-sm text-[#F4F0E8]">{lang.language}</span>
                  {lang.proficiency ? (
                    <span className="font-mono text-[11px] text-[#5C6B4E] mt-0.5 font-bold">{lang.proficiency}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {/* Core Soft Skills */}
          <div className="md:col-span-6 p-4 sm:p-5 rounded-xl bg-[#13151A] border border-[#22242E]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#DDD1C0] font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#5C6B4E]" />
                <span>Professional & Soft Competencies</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-[#181A20] font-mono text-[10px] text-[#8E877D]">
                Core Strengths
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {PORTFOLIO_DATA.profile.softSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-[#0E1014] border border-[#20222A] text-xs font-mono text-[#DDD1C0] font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
