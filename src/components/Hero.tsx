import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  ArrowDownRight, 
  MapPin, 
  Clock, 
  FileText, 
  Terminal, 
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  Check,
  Sparkles
} from 'lucide-react';
import { Card3D } from './Card3D';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PORTRAIT_IMAGE } from '../assets/portraitBase64';

interface HeroProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [bengaluruTime, setBengaluruTime] = useState('');
  const [activePanel, setActivePanel] = useState<'stack' | 'experience' | 'overview'>('stack');

  // Subtle mouse tilt for the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 200 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-5deg', '5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const xPct = (e.clientX - rect.left) / width - 0.5;
    const yPct = (e.clientY - rect.top) / height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setBengaluruTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const marqueeKeywords = [
    '● OPEN FOR JOB OPPORTUNITIES',
    'Python & Django Architecture',
    'Java (Intermediate)',
    'SQL Relational Systems',
    'Kotlin Mobile Applications',
    'MCA @ Kristu Jayanti University',
    '11+ Verified Professional Credentials',
    'Agile Methodologies & Data Analytics',
    'IGRA Company Industrial Internship',
    'Pan-India Relocation Available',
  ];

  return (
    <section className="relative pt-20 pb-4 sm:pt-24 sm:pb-6 flex flex-col overflow-hidden bg-transparent text-[#F4F0E8] editorial-grain">
      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#191B21_1px,transparent_1px),linear-gradient(to_bottom,#191B21_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_35%,#000_70%,transparent_100%)] pointer-events-none opacity-40 -z-10" />

      {/* Atmospheric earthy ambient glows */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#C75D38]/[0.03] rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#5C6B4E]/[0.025] rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top Status & Editorial Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6 pb-3 border-b border-[#1E2028]"
        >
          {/* Editorial "OPEN FOR JOBS" Badge */}
          <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-1.5 rounded-lg bg-[#111317] border border-[#262832] text-xs font-mono max-w-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C75D38] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C75D38]"></span>
            </span>
            <span className="font-bold text-[#F4F0E8] tracking-wider sm:tracking-widest uppercase text-[10px] sm:text-[11px] truncate">
              01 // OPEN FOR JOB OPPORTUNITIES — 2026
            </span>
          </div>

          {/* Location & Real-time IST Coordinates */}
          <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono text-[#8E877D]">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#5C6B4E]" />
              <span className="text-[#DDD1C0]">Bengaluru, IN (Open Pan India)</span>
            </div>
            <span className="text-[#363942]">•</span>
            <div className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C75D38]" />
              <span className="text-[#DDD1C0] font-bold">{bengaluruTime || '04:30 PM IST'}</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Headline JISHA J on single line + Subtitle + Narrative + Buttons */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Category Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2 text-xs font-mono"
            >
              <span className="px-2.5 py-0.5 rounded bg-[#16181F] border border-[#282B35] text-[#C4B49E] uppercase tracking-widest font-bold text-[10px]">
                MCA Candidate & Software Developer
              </span>
              <span className="text-[#4E525E]">/</span>
              <span className="text-[#8E877D] text-[11px]">Kristu Jayanti University</span>
            </motion.div>

            {/* Massive Typographic Headline - Single Line */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display font-black text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl leading-none tracking-tight text-[#F4F0E8] whitespace-nowrap select-none"
              >
                JISHA J
              </motion.h1>

              {/* Sub-headline with editorial serif italics */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-serif italic text-2xl sm:text-3xl text-[#C4B49E] tracking-wide"
              >
                Architecting software with <span className="text-[#C75D38] not-italic font-sans font-bold">agility</span> and <span className="text-[#5C6B4E] not-italic font-sans font-bold">precision</span>.
              </motion.p>
            </div>

            {/* Narrative Positioning Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="space-y-3 text-[#A8A196]"
            >
              <p className="text-sm sm:text-base leading-relaxed text-[#DDD1C0]">
                <strong className="text-[#F4F0E8] font-bold">Master of Computer Applications (MCA)</strong> candidate at Kristu Jayanti University with industrial internship experience at <span className="text-[#C75D38] font-mono font-bold">IGRA Company</span>, 11 verified professional credentials, and a versatile technical foundation across Python, SQL, Java (Intermediate), and Kotlin.
              </p>
              <p className="text-xs sm:text-sm text-[#8E877D] font-mono">
                Ready for full-time engineering and cross-functional technical associate roles across India.
              </p>
            </motion.div>

            {/* Real Editorial Buttons with Magnetic Hover Interactions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#opportunities"
                data-cursor="EXPLORE"
                className="group px-6 py-3.5 rounded-xl bg-[#C75D38] hover:bg-[#B24E2B] text-[#F4F0E8] font-mono text-xs font-bold tracking-wider uppercase flex items-center gap-2.5 transition-all shadow-md hover:shadow-[#C75D38]/20 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>What I'm Looking For</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </a>

              <a
                href="#projects"
                data-cursor="WORKS"
                className="group px-5 py-3.5 rounded-xl bg-[#13151A] hover:bg-[#1C1F26] border border-[#282B34] hover:border-[#3E424E] text-[#F4F0E8] font-mono text-xs font-semibold tracking-wider uppercase flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <span>Selected Works</span>
                <ArrowDownRight className="w-3.5 h-3.5 text-[#5C6B4E] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                onClick={onOpenResume}
                data-cursor="RESUME"
                className="group px-5 py-3.5 rounded-xl bg-[#13151A] hover:bg-[#1C1F26] border border-[#282B34] hover:border-[#C4B49E] text-[#DDD1C0] hover:text-[#F4F0E8] font-mono text-xs font-bold tracking-wider uppercase flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#C75D38]" />
                <span>Resume →</span>
              </button>

              <button
                onClick={onOpenTerminal}
                data-cursor="CLI"
                className="px-4 py-3.5 rounded-xl bg-[#111317] hover:bg-[#181B21] border border-[#23252E] text-[#8E877D] hover:text-[#F4F0E8] font-mono text-xs flex items-center gap-1.5 transition-colors"
                title="Open Command Line Terminal"
              >
                <Terminal className="w-3.5 h-3.5 text-[#5C6B4E]" />
                <span>CLI_</span>
              </button>
            </motion.div>

            {/* Candidate Technical Matrix Bento Card - Integrated directly in Left Column */}
            <Card3D className="w-full pt-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="relative w-full bg-[#111317]/85 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-[#242730] shadow-xl space-y-3.5"
              >
                {/* Card Header with Technical Metadata */}
                <div className="flex items-center justify-between pb-2.5 border-b border-[#1E2028]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-md bg-[#181A20] border border-[#2F323D] flex items-center justify-center font-display font-black text-xs text-[#C75D38]">
                      JJ
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xs text-[#F4F0E8] tracking-wide uppercase">
                        Technical Matrix
                      </h3>
                      <p className="font-mono text-[10px] text-[#8E877D]">
                        MCA Pursuing • BCA (74%)
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded bg-[#181A20] border border-[#2B2E37] font-mono text-[10px] font-bold text-[#DDD1C0]">
                    MCA '27
                  </span>
                </div>

                {/* Monospaced Switcher Tabs */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#0A0B0D] border border-[#1C1E24]">
                  <button
                    onClick={() => setActivePanel('stack')}
                    className={`py-1.5 rounded-md text-[11px] font-mono font-bold transition-all ${
                      activePanel === 'stack'
                        ? 'bg-[#181A20] text-[#F4F0E8] border border-[#2D303A]'
                        : 'text-[#7A7368] hover:text-[#DDD1C0]'
                    }`}
                  >
                    Tech Core
                  </button>
                  <button
                    onClick={() => setActivePanel('experience')}
                    className={`py-1.5 rounded-md text-[11px] font-mono font-bold transition-all ${
                      activePanel === 'experience'
                        ? 'bg-[#181A20] text-[#F4F0E8] border border-[#2D303A]'
                        : 'text-[#7A7368] hover:text-[#DDD1C0]'
                    }`}
                  >
                    Experience
                  </button>
                  <button
                    onClick={() => setActivePanel('overview')}
                    className={`py-1.5 rounded-md text-[11px] font-mono font-bold transition-all ${
                      activePanel === 'overview'
                        ? 'bg-[#181A20] text-[#F4F0E8] border border-[#2D303A]'
                        : 'text-[#7A7368] hover:text-[#DDD1C0]'
                    }`}
                  >
                    Metrics
                  </button>
                </div>

                {/* Panel Content */}
                {activePanel === 'stack' && (
                  <div className="space-y-2 text-xs font-mono">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171D] border border-[#232630] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[#C75D38]" />
                        <span className="text-[#F4F0E8] font-bold">Python / Django & SQL</span>
                      </div>
                      <span className="text-[10px] text-[#5C6B4E] uppercase font-bold">
                        Primary Stack
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171D] border border-[#232630] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#5C6B4E]" />
                        <span className="text-[#F4F0E8] font-bold">Java (Intermediate) & Kotlin</span>
                      </div>
                      <span className="text-[10px] text-[#DDD1C0] uppercase font-bold">
                        OOP & Mobile
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171D] border border-[#232630] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#C4B49E]" />
                        <span className="text-[#F4F0E8] font-bold">HTML, CSS, PHP, DSA & Agile</span>
                      </div>
                      <span className="text-[10px] text-[#8E877D] uppercase font-bold">
                        Full Lifecycle
                      </span>
                    </div>
                  </div>
                )}

                {activePanel === 'experience' && (
                  <div className="space-y-2 text-xs font-mono">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171D] border border-[#232630] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#F4F0E8]">IGRA Company Internship</span>
                        <span className="text-[10px] text-[#C75D38]">Jun–Jul '24</span>
                      </div>
                      <p className="text-[11px] text-[#A8A196] leading-snug">
                        Engineered dynamic web interfaces, input validation modules, and cross-browser components with Python.
                      </p>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171D] border border-[#232630] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#F4F0E8]">SHELLS Fest Coordinator</span>
                        <span className="text-[10px] text-[#5C6B4E]">2025</span>
                      </div>
                      <p className="text-[11px] text-[#A8A196] leading-snug">
                        Spearheaded event scheduling, stage coordination, and inter-department student teams.
                      </p>
                    </div>
                  </div>
                )}

                {activePanel === 'overview' && (
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-[#15171D] border border-[#232630]">
                      <span className="text-[10px] uppercase text-[#7A7368] block">Credentials</span>
                      <span className="font-display font-black text-lg text-[#F4F0E8] my-0.5 block">11+</span>
                      <span className="text-[10px] text-[#8E877D]">Cisco, NPTEL, Infosys</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#15171D] border border-[#232630]">
                      <span className="text-[10px] uppercase text-[#7A7368] block">BCA Score</span>
                      <span className="font-display font-black text-lg text-[#C75D38] my-0.5 block">74%</span>
                      <span className="text-[10px] text-[#8E877D]">Kristu Jayanti</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#15171D] border border-[#232630]">
                      <span className="text-[10px] uppercase text-[#7A7368] block">Projects</span>
                      <span className="font-display font-black text-lg text-[#5C6B4E] my-0.5 block">04</span>
                      <span className="text-[10px] text-[#8E877D]">Web, Mobile & DB</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#15171D] border border-[#232630]">
                      <span className="text-[10px] uppercase text-[#7A7368] block">Mobility</span>
                      <span className="font-display font-black text-sm text-[#F4F0E8] my-0.5 block">PAN INDIA</span>
                      <span className="text-[10px] text-[#C4B49E]">Immediate</span>
                    </div>
                  </div>
                )}

                {/* Verified Source of Truth Ribbon */}
                <div className="pt-2 border-t border-[#1E2028] flex items-center justify-between text-[11px] font-mono text-[#7A7368]">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#5C6B4E]" />
                    <span className="text-[#DDD1C0]">Single Source of Truth Verified</span>
                  </div>
                  <span className="text-[#C75D38] font-bold">Active</span>
                </div>
              </motion.div>
            </Card3D>
          </div>

          {/* Right Column: TOP-RIGHT CORNER PORTRAIT PHOTO */}
          <div className="lg:col-span-5">
            
            {/* Top-Right Corner Editorial Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                perspective: 900,
                rotateX: rotateX,
                rotateY: rotateY,
              }}
              data-cursor="PORTRAIT"
              className="w-full group relative"
            >
              {/* Backing Ambient Warm Glow */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-[#C75D38]/30 via-[#5C6B4E]/20 to-[#C4B49E]/30 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Architectural Frame with Corner Crosshairs */}
              <div className="relative rounded-2xl overflow-hidden bg-[#111317]/95 backdrop-blur-md border border-[#2B2E38] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500 group-hover:border-[#C75D38] group-hover:shadow-[0_0_40px_rgba(199,93,56,0.25)]">
                
                {/* Top Metadata Tag inside Portrait Box */}
                <div className="flex items-center justify-between px-3 py-2 text-[10px] font-mono text-[#8E877D] border-b border-[#1E2028] mb-3 bg-[#0E1013] rounded-xl">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C75D38]" />
                    <span className="font-bold text-[#F4F0E8] tracking-wider">PORTRAIT ARCHIVE // 01</span>
                  </div>
                  <span className="text-[#5C6B4E] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#181D17] border border-[#293627]">
                    VERIFIED CANDIDATE
                  </span>
                </div>

                {/* High Resolution Portrait Container */}
                <div className="relative aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-[#0A0B0D] shadow-inner group/img">
                  <img
                    src={PORTRAIT_IMAGE}
                    alt="Jisha J — Software Developer & MCA Candidate"
                    className="w-full h-full object-cover object-top filter brightness-105 contrast-105 transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
                    referrerPolicy="no-referrer"
                  />

                  {/* Subtle Warm Vignette & Color Balance */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/85 via-transparent to-transparent opacity-75 pointer-events-none" />
                  <div className="absolute inset-0 bg-[#C75D38]/[0.03] mix-blend-color pointer-events-none" />

                  {/* Floating Bottom Glass Tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-3 rounded-xl bg-[#0E1013]/90 backdrop-blur-md border border-[#262832] text-xs font-mono shadow-lg">
                    <div>
                      <p className="font-display font-black text-sm text-[#F4F0E8] tracking-tight">JISHA J</p>
                      <p className="text-[10px] text-[#C4B49E] font-medium">Software Developer • MCA Candidate</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#181D17] border border-[#2B3828] text-[#7E8F70] text-[10px] font-bold tracking-wider uppercase">
                      READY FOR ROLES
                    </span>
                  </div>
                </div>

                {/* Architectural Corner Accent Markers */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#C75D38]" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#C75D38]" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#C75D38]" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#C75D38]" />
              </div>
            </motion.div>
          </div>
      </div>
      </div>

      {/* Infinite Horizontal Marquee Ticker with Hairline Editorial Rules */}
      <div className="mt-6 sm:mt-8 border-y border-[#1E2026] bg-[#0E1013]/80 backdrop-blur-sm py-2.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeKeywords, ...marqueeKeywords].map((keyword, index) => (
            <div
              key={index}
              className="flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-[#A8A196] whitespace-nowrap"
            >
              <span className={keyword.includes('OPEN') ? 'text-[#F4F0E8] font-black' : ''}>
                {keyword}
              </span>
              <span className="w-1.5 h-1.5 bg-[#C75D38] rotate-45" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
