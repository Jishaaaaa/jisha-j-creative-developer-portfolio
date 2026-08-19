import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  onOpenResume,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-xs text-[#DDD1C0]">
          <p className="text-[#C75D38] font-bold">JISHA J — DEVELOPER TERMINAL v1.0</p>
          <p className="text-[#A8A196]">
            Type <span className="text-[#F4F0E8] font-bold">help</span> to view all commands.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs text-[#DDD1C0]">
            <p className="text-[#C75D38] font-bold mb-1">Available Commands:</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">whoami</span> — Candidate summary and active status</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">opportunities</span> — Career direction & roles sought</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">projects</span> — 4 core engineering case studies</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">skills</span> — Technical stack breakdown</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">experience</span> — IGRA Company internship & leadership</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">education</span> — MCA @ Kristu Jayanti, BCA, PUC, SSLC</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">certs</span> — List all 11 verified certifications</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">contact</span> — Professional email, LinkedIn, and GitHub</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">resume</span> — Open curriculum vitae viewer</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">clear</span> — Clear terminal window</p>
            <p><span className="text-[#F4F0E8] font-bold w-28 inline-block">hire</span> — Initiate interview discussion</p>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="space-y-1.5 text-xs text-[#DDD1C0] bg-[#111317] p-3 rounded-xl border border-[#22242E]">
            <div className="flex items-center gap-2">
              <p className="text-[#F4F0E8] font-bold text-sm">Jisha J</p>
              <span className="text-[10px] bg-[#181D17] text-[#7E8F70] font-bold px-2 py-0.5 rounded border border-[#2B3828]">OPEN FOR JOBS</span>
            </div>
            <p className="text-[#C75D38] font-mono">{PORTFOLIO_DATA.profile.title}</p>
            <p className="text-[#A8A196]">{PORTFOLIO_DATA.profile.summary}</p>
            <p className="text-[#5C6B4E] pt-1">📍 {PORTFOLIO_DATA.profile.location} • {PORTFOLIO_DATA.profile.relocation}</p>
            <p className="text-[#8E877D] text-[11px]">🗣 Languages: English (Proficient), Tamil (Intermediate), Kannada, Hindi</p>
          </div>
        );
        break;

      case 'opportunities':
      case 'jobs':
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-[#C75D38] font-bold">● WHAT I'M LOOKING FOR:</p>
            <p className="text-[#DDD1C0]">• <strong>Technical Track:</strong> Software Developer, Python Web Developer, Database Associate, Application Developer</p>
            <p className="text-[#DDD1C0]">• <strong>Professional/Operational Track:</strong> Data/Business Analyst Trainee, Technical Coordinator, Operations Trainee</p>
            <p className="text-[#8E877D] text-[11px]">Flexibility: Pan-India relocation ready.</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-[#C4B49E] font-bold">Featured Case Studies:</p>
            {PORTFOLIO_DATA.projects.map((p) => (
              <div key={p.id} className="p-2.5 rounded-lg bg-[#111317] border border-[#22242E]">
                <p className="text-[#F4F0E8] font-bold">{p.number} — {p.title} <span className="text-[#C4B49E] font-normal text-[11px]">({p.category})</span></p>
                <p className="text-[#8E877D] text-[11px] mt-0.5">{p.tagline}</p>
                <p className="text-[#5C6B4E] font-mono text-[10px] mt-1">Stack: {p.technologies.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-[#C4B49E] font-bold">Technical Stacks (Resume Verified):</p>
            <p><span className="text-[#8E877D]">Languages:</span> <span className="text-[#F4F0E8]">Python, Java (Intermediate), Kotlin, C</span></p>
            <p><span className="text-[#8E877D]">Web & Backend:</span> <span className="text-[#F4F0E8]">Django, .NET, PHP, HTML, CSS</span></p>
            <p><span className="text-[#8E877D]">Databases & Data:</span> <span className="text-[#F4F0E8]">SQL, MongoDB, Data Analytics, DSA</span></p>
            <p><span className="text-[#8E877D]">Methodology:</span> <span className="text-[#F4F0E8]">Agile, Git/GitHub, Microsoft Excel, Cloud Security</span></p>
          </div>
        );
        break;

      case 'certs':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-[#C4B49E] font-bold mb-1">11 Verified Certifications:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
              {PORTFOLIO_DATA.certifications.map((c) => (
                <p key={c.id} className="text-[#DDD1C0]">
                  • <span className="text-[#F4F0E8]">{c.name}</span> <span className="text-[#7A7368]">({c.issuer}, {c.year})</span>
                </p>
              ))}
            </div>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-[#C4B49E] font-bold">Experience & Leadership:</p>
            <div className="p-2.5 rounded-lg bg-[#111317] border border-[#22242E]">
              <p className="text-[#F4F0E8] font-bold">IGRA Company — Python Web Developer Intern</p>
              <p className="text-[#8E877D] text-[11px]">June 2024 – July 2024 • Bengaluru, India</p>
              <p className="text-[#DDD1C0] text-[11px] mt-1">• Engineered interactive web pages, dynamic forms, and tested front-end components using Python, HTML, CSS.</p>
            </div>
            <p className="text-[#DDD1C0] text-[11px]">• SHELLS University Fest 2025 Coordinator</p>
            <p className="text-[#DDD1C0] text-[11px]">• Farmers Market Initiative & Technical Team Volunteer</p>
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-1.5 text-xs">
            <p className="text-[#C4B49E] font-bold">Academic Background:</p>
            {PORTFOLIO_DATA.education.map((edu, idx) => (
              <p key={idx} className="text-[#DDD1C0]">
                • <strong className="text-[#F4F0E8]">{edu.degree}</strong> ({edu.year}) — {edu.institution} <span className="text-[#5C6B4E]">[{edu.score}]</span>
              </p>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1.5 text-xs text-[#DDD1C0]">
            <p className="text-[#C75D38] font-bold">Contact Coordinates:</p>
            <p>📧 Email: <a href={`mailto:${PORTFOLIO_DATA.profile.email}`} className="text-[#F4F0E8] underline">{PORTFOLIO_DATA.profile.email}</a></p>
            <p>💼 LinkedIn: <a href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noreferrer" className="text-[#5C6B4E] underline">{PORTFOLIO_DATA.profile.linkedin}</a></p>
            <p>🐙 GitHub: <a href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noreferrer" className="text-[#DDD1C0] underline">{PORTFOLIO_DATA.profile.github}</a></p>
            <p>📍 Location: Bengaluru, Karnataka (Open to Pan India Opportunities)</p>
          </div>
        );
        break;

      case 'resume':
        output = (
          <div className="text-xs text-[#5C6B4E]">
            Opening official curriculum vitae viewer...
          </div>
        );
        setTimeout(() => {
          onClose();
          onOpenResume();
        }, 500);
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'hire':
      case 'sudo hire':
        output = (
          <div className="p-3 rounded-xl bg-[#181D17] border border-[#2B3828] text-[#DDD1C0] text-xs space-y-1">
            <p className="font-bold text-[#F4F0E8]">🎉 Excellent decision!</p>
            <p>Jisha J is ready to contribute with agility and dedication.</p>
            <p className="pt-1 text-[#F4F0E8]">Connect via email: <a href={`mailto:${PORTFOLIO_DATA.profile.email}`} className="underline font-bold text-[#C75D38]">{PORTFOLIO_DATA.profile.email}</a></p>
          </div>
        );
        break;

      default:
        output = (
          <p className="text-[#C75D38] text-xs">
            Command not recognized: <span className="font-bold">{cmd}</span>. Type <span className="text-white underline font-mono">help</span> for available commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0B0C0E] border border-[#262832] rounded-2xl shadow-2xl overflow-hidden z-10 my-auto max-h-[85vh] flex flex-col font-mono"
        >
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0E1013] border-b border-[#1E2028] shrink-0">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#C75D38] cursor-pointer" onClick={onClose} />
                <span className="w-3 h-3 rounded-full bg-[#C4B49E]" />
                <span className="w-3 h-3 rounded-full bg-[#5C6B4E]" />
              </div>
              <span className="text-xs text-[#8E877D] font-mono ml-2 flex items-center gap-1.5 truncate">
                <TerminalIcon className="w-3.5 h-3.5 text-[#C75D38] shrink-0" />
                <span className="truncate">jisha@developer-portfolio:~</span>
              </span>
            </div>

            <button
              onClick={onClose}
              className="text-[#8E877D] hover:text-[#F4F0E8] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Console Logs */}
          <div className="p-4 sm:p-6 flex-1 max-h-[50vh] sm:max-h-[60vh] overflow-y-auto space-y-4 text-xs">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#8E877D]">
                  <span className="text-[#C75D38] font-bold">jisha@dev:~$</span>
                  <span className="text-[#F4F0E8] font-semibold">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Terminal Prompt Input */}
          <form
            onSubmit={handleCommand}
            className="flex items-center gap-2 px-4 py-3 bg-[#0E1013] border-t border-[#1E2028]"
          >
            <span className="text-[#C75D38] font-bold text-xs">jisha@dev:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help' or any command..."
              className="flex-1 bg-transparent border-none text-[#F4F0E8] text-xs font-mono focus:outline-none placeholder-[#6B655D]"
            />
            <button
              type="submit"
              className="text-[#7A7368] hover:text-[#F4F0E8] transition-colors"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
