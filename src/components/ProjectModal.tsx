import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ExternalLink, 
  Github, 
  Layers, 
  Check, 
  Terminal, 
  Workflow, 
  Cpu, 
  ArrowRight,
  Database,
  Smartphone,
  ShieldCheck
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#111317] border border-[#262832] rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col text-[#F4F0E8]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-5 sm:p-7 border-b border-[#1E2028] bg-[#0E1013] shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs sm:text-sm font-black text-[#C75D38]">
                CASE STUDY // {project.number}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#181A20] font-mono text-xs text-[#C4B49E] border border-[#2B2E38]">
                {project.category}
              </span>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-lg bg-[#181A20] hover:bg-[#252832] border border-[#282B34] flex items-center justify-center text-[#DDD1C0] hover:text-[#F4F0E8] transition-colors"
              aria-label="Close Project Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 sm:p-8 space-y-6 sm:space-y-7 overflow-y-auto">
            {/* Title & Tagline */}
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-black text-[#F4F0E8] tracking-tight">
                {project.title}
              </h3>
              <p className="font-mono text-sm sm:text-base text-[#5C6B4E] font-bold mt-1.5">
                {project.tagline}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#7A7368] font-bold block mb-2.5">
                Technologies & Tools Applied
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-[#0E1013] border border-[#22242D] text-xs font-mono text-[#DDD1C0] flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C75D38]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Overview / Narrative */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1013] border border-[#1E2028]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold block mb-2">
                System Overview & Context
              </span>
              <p className="text-xs sm:text-sm text-[#A8A196] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Engineering Responsibilities */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#7A7368] font-bold block mb-3">
                Key Development & Implementation Deliverables
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.responsibilities.map((resp, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#0E1013] border border-[#1E2028] flex items-start gap-2.5"
                  >
                    <Check className="w-4 h-4 text-[#5C6B4E] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#DDD1C0] leading-relaxed">
                      {resp}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* System Flow Sequence */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#7A7368] font-bold block mb-3 flex items-center gap-2">
                <Workflow className="w-4 h-4 text-[#5C6B4E]" />
                <span>Architecture & Data Flow</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {project.systemFlow.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#0E1013] border border-[#1E2028] flex flex-col justify-between"
                  >
                    <span className="font-mono text-xs text-[#C75D38] font-bold mb-2">
                      PHASE 0{idx + 1}
                    </span>
                    <span className="text-xs text-[#A8A196] leading-snug">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code / Architecture Snippet */}
            {project.architectureSnippet && (
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#7A7368] font-bold block mb-2 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#5C6B4E]" />
                  <span>Architecture & System Excerpt</span>
                </span>
                <pre className="p-4 sm:p-5 rounded-xl bg-[#08090B] border border-[#1E2028] font-mono text-xs text-[#DDD1C0] overflow-x-auto leading-relaxed">
                  <code>{project.architectureSnippet}</code>
                </pre>
              </div>
            )}

            {/* GitHub Link & Actions */}
            <div className="pt-4 border-t border-[#1E2028] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-[#C75D38] hover:bg-[#B24E2B] text-white font-mono font-bold text-xs flex items-center gap-2 transition-all shadow-xs"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-[#181A20] hover:bg-[#22252C] border border-[#282B34] text-xs font-mono text-[#DDD1C0] transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
