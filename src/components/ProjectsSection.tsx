import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, 
  ArrowRight,
  Code2,
  Database,
  Smartphone,
  Layers,
  Activity,
  Calendar,
  GraduationCap,
  ShieldCheck,
  Check,
  Workflow,
  ExternalLink
} from 'lucide-react';
import { Card3D } from './Card3D';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const categories = ['All', 'Mobile', 'Enterprise', 'Web', 'Architecture'];

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 relative bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
                04 // SELECTED WORKS & CASE STUDIES
              </span>
              <div className="h-px w-16 bg-[#2E313C]" />
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-[#F4F0E8] tracking-tight">
              Featured Case Studies
            </h2>
            <p className="font-serif italic text-lg sm:text-xl text-[#C4B49E] mt-2">
              Deep dives into architecture, database schemas, and end-to-end implementation.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#13151A] p-1.5 rounded-xl border border-[#22242E] max-w-full overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#C75D38] text-white shadow-sm'
                    : 'text-[#8E877D] hover:text-[#F4F0E8] hover:bg-[#1C1F26]'
                }`}
              >
                {cat === 'All' ? 'All (4)' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Editorial Project Stories */}
        <div className="space-y-8 sm:space-y-16">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isHovered = hoveredProjectId === project.id;

            return (
              <Card3D key={project.id} className="w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  data-cursor="CASE STUDY"
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => setHoveredProjectId(null)}
                  onClick={() => onSelectProject(project)}
                  className="group relative cursor-pointer rounded-3xl p-5 sm:p-8 md:p-10 bg-[#111317]/85 backdrop-blur-xl border border-[#232630] hover:border-[#C75D38] transition-all duration-500 overflow-hidden shadow-2xl hover:shadow-[0_20px_50px_rgba(199,93,56,0.08)]"
                >
                  {/* Background Accent Lines on Hover */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#C75D38]/[0.03] rounded-full blur-2xl pointer-events-none transition-opacity opacity-0 group-hover:opacity-100" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left or Right Content depending on index */}
                    <div className={`lg:col-span-7 space-y-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                      {/* Metadata bar */}
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-2xl sm:text-3xl font-black text-[#C75D38] tracking-tight">
                          {project.number}
                        </span>
                        <span className="h-4 w-px bg-[#2E313C]" />
                        <span className="px-3 py-1 rounded-md bg-[#181A20] font-mono text-xs font-bold text-[#C4B49E] border border-[#2B2E38]">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-[#7A7368] hidden sm:inline">
                          Full-Stack Architecture
                        </span>
                      </div>

                      {/* Title & Tagline with dynamic shift */}
                      <div className="space-y-1">
                        <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#F4F0E8] group-hover:text-[#C75D38] transition-colors tracking-tight leading-tight flex items-center gap-3">
                          <span>{project.title}</span>
                          <ArrowUpRight className="w-5 h-5 text-[#C75D38] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </h3>
                        <p className="font-mono text-xs sm:text-sm font-bold text-[#5C6B4E]">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[#A8A196] leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {project.highlights.slice(0, 4).map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5 text-xs text-[#DDD1C0] p-3 rounded-xl bg-[#16181F] border border-[#242732]">
                            <Check className="w-3.5 h-3.5 text-[#5C6B4E] shrink-0 mt-0.5" />
                            <span className="leading-snug">{highlight}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technology tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-3.5 py-1.5 rounded-lg bg-[#0E1013] border border-[#22242D] font-mono text-xs text-[#DDD1C0] font-medium transition-colors group-hover:border-[#333642]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Abstract Designed Project Cover */}
                    <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="relative p-6 sm:p-7 rounded-2xl bg-[#0E1013] border border-[#22242D] space-y-4 group-hover:border-[#C75D38]/50 transition-all shadow-inner">
                        {/* Cover Header */}
                        <div className="flex items-center justify-between pb-3.5 border-b border-[#1C1E26]">
                          <div className="flex items-center gap-2 font-mono text-xs text-[#8E877D]">
                            <Workflow className="w-4 h-4 text-[#C75D38]" />
                            <span className="font-bold">SYSTEM BLUEPRINT // {project.number}</span>
                          </div>
                          <span className="font-mono text-[10px] text-[#5C6B4E] uppercase font-bold px-2 py-0.5 rounded bg-[#151914] border border-[#263022]">
                            VERIFIED
                          </span>
                        </div>

                        {/* Cover Visual Motifs */}
                        <div className="space-y-3 font-mono text-xs">
                          <div className="p-3.5 rounded-xl bg-[#15171D] border border-[#22252F] flex items-center justify-between">
                            <span className="text-[#7A7368]">Primary Stack:</span>
                            <span className="text-[#F4F0E8] font-bold">
                              {project.technologies[0]} + {project.technologies[1] || 'SQL'}
                            </span>
                          </div>

                          <div className="p-3.5 rounded-xl bg-[#15171D] border border-[#22252F] text-[11px] text-[#A8A196]">
                            <span className="text-[#C75D38] font-bold">● Core Deliverable:</span> {project.responsibilities[0]}
                          </div>

                          <div className="p-3.5 rounded-xl bg-[#15171D] border border-[#22252F] flex items-center justify-between text-[11px]">
                            <span className="text-[#7A7368]">Pipeline Stages:</span>
                            <span className="text-[#DDD1C0] font-bold">
                              {project.systemFlow.length} Documented Phases
                            </span>
                          </div>
                        </div>

                        {/* Interactive CTA */}
                        <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#C4B49E] group-hover:text-[#F4F0E8] transition-colors font-bold">
                          <span>Inspect Case Study Architecture →</span>
                          <ArrowUpRight className="w-4 h-4 text-[#C75D38] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Card3D>
            );
          })}
        </div>
      </div>
    </section>
  );
};
