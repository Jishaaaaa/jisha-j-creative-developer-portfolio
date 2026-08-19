import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  FileText, 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  Briefcase,
  GraduationCap,
  Award
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setIsDownloading(true);
    
    // Generate clean ATS HTML resume file for instant direct download
    const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Jisha J — Resume</title>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.5; color: #111; padding: 40px; max-width: 800px; margin: auto; font-size: 13px; }
    h1 { font-size: 24px; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
    h2 { font-size: 14px; border-bottom: 1.5px solid #222; padding-bottom: 3px; margin-top: 20px; margin-bottom: 8px; text-transform: uppercase; color: #222; }
    h3 { font-size: 13px; margin: 4px 0 2px 0; }
    .contact-bar { font-size: 12px; color: #444; margin-bottom: 15px; }
    .contact-bar a { color: #111; text-decoration: none; }
    .job-title { font-weight: bold; color: #333; font-size: 12px; }
    .date { float: right; font-weight: normal; color: #555; }
    ul { margin: 4px 0 10px 18px; padding: 0; }
    li { margin-bottom: 3px; }
    .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  </style>
</head>
<body>
  <h1>JISHA J</h1>
  <div class="contact-bar">
    Bengaluru, Karnataka, India (Open to Pan-India) | ${PORTFOLIO_DATA.profile.email} | 
    <a href="${PORTFOLIO_DATA.profile.linkedin}">LinkedIn</a> | 
    <a href="${PORTFOLIO_DATA.profile.github}">GitHub</a>
  </div>

  <h2>Profile Summary</h2>
  <p>${PORTFOLIO_DATA.profile.summary}</p>

  <h2>Education</h2>
  ${PORTFOLIO_DATA.education.map(e => `
    <div>
      <span class="date">${e.year}</span>
      <h3><strong>${e.degree}</strong> — ${e.institution}</h3>
      <p style="margin: 2px 0; color: #444;">Score / Status: ${e.score}${e.details ? ` (${e.details})` : ''}</p>
    </div>
  `).join('')}

  <h2>Industrial Experience</h2>
  ${PORTFOLIO_DATA.experience.map(exp => `
    <div>
      <span class="date">${exp.duration}</span>
      <h3><strong>${exp.role}</strong> — ${exp.company} (${exp.location})</h3>
      <ul>
        ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
      </ul>
    </div>
  `).join('')}

  <h2>Academic Projects</h2>
  ${PORTFOLIO_DATA.projects.map(p => `
    <div>
      <h3><strong>${p.title}</strong> (${p.technologies.join(', ')})</h3>
      <p style="margin: 2px 0;">${p.description}</p>
      <ul>
        ${p.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  `).join('')}

  <h2>Technical Proficiency</h2>
  <p><strong>Languages & Core:</strong> Python, SQL, HTML, CSS, C, Java (Intermediate), Kotlin, PHP, .NET, Django.</p>
  <p><strong>Data & Concepts:</strong> Data Structures & Algorithms (DSA), Agile Methodologies, MongoDB, Data Analytics, Cloud Security, Microsoft Excel.</p>

  <h2>Professional Certifications (11 Verified)</h2>
  <ul>
    ${PORTFOLIO_DATA.certifications.map(c => `<li><strong>${c.name}</strong> — ${c.issuer} (${c.year})</li>`).join('')}
  </ul>

  <h2>Languages Known</h2>
  <p>English (Proficient), Tamil (Intermediate), Kannada, Hindi</p>

  <h2>Leadership & Volunteering</h2>
  ${PORTFOLIO_DATA.leadershipAndVolunteering.map(v => `
    <p><strong>${v.title}</strong> (${v.organization}, ${v.year}): ${v.description}</p>
  `).join('')}
</body>
</html>`;

    const blob = new Blob([resumeHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jisha-J-Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setIsDownloading(false);
    }, 1200);
  };

  const handleCopyMarkdown = () => {
    const markdownContent = `# JISHA J
**MCA Student | Software Developer | Professional Candidate**
Bengaluru, Karnataka, India | jishajain1@gmail.com
LinkedIn: https://www.linkedin.com/in/jisha-j-3a51a827b
GitHub: https://github.com/Jishaaaaa
Status: OPEN FOR JOB OPPORTUNITIES (Pan-India)

## PROFILE SUMMARY
${PORTFOLIO_DATA.profile.summary}

## EDUCATION
- MCA (Master of Computer Applications) | Kristu Jayanti University | 2025–2027 | Status: Pursuing
- BCA (Bachelor of Computer Applications) | Kristu Jayanti College, Autonomous | 2022–2025 | 74%
- Class XII (PUC) | CMR National PU College | 2021–2022 | 76%
- Class X (SSLC) | St. Joseph Convent Girls High School | 2019–2020 | 83.68%

## INDUSTRIAL INTERNSHIP
IGRA Company — Python Web Developer Intern (June 2024 – July 2024)
- Developed interactive web pages using Python, HTML, and CSS.
- Designed and implemented web forms with form submission and user interaction features.
- Assisted in developing and testing front-end components to ensure functionality and usability.

## PROJECTS
1. Blood Donation Management App (Kotlin)
2. Pharmacy Management System (PHP, SQL, HTML, CSS)
3. Employee Leave Management System (Python, Django, SQL)
4. Student Information System (Software Engineering & SQL Architecture)

## CERTIFICATIONS (11 VERIFIED)
- Ethical Hacking Essentials (EHE) - Cynexera 2026
- Introduction to Agile - Simplilearn 2026
- Data Analytics Certification 2026
- Introduction to Machine Learning - NPTEL 2026
- Cisco Certified Support Technician Cybersecurity - 2025
- Microsoft Excel - Udemy 2025
- Blockchain in Depth - Infosys Springboard 2025
- Java Programming Fundamentals - Infosys Springboard 2025
- MongoDB Certification - Java Developer Path 2024
- The Joy of Computing Using Python - NPTEL 2024
- Cloud Security Fundamentals - Palo Alto Networks 2024

## LANGUAGES KNOWN
English (Proficient), Tamil (Intermediate), Kannada, Hindi
`;

    navigator.clipboard.writeText(markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-10 no-print">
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
          className="relative w-full max-w-4xl bg-[#111317] border border-[#262832] rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col text-[#F4F0E8]"
        >
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between p-4 sm:p-5 border-b border-[#1E2028] bg-[#0E1013] gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#181A20] border border-[#2B2E38] flex items-center justify-center text-[#C75D38]">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-xs sm:text-sm text-[#F4F0E8]">
                    Jisha J — Curriculum Vitae
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#181D17] border border-[#2A3626] text-[#7E8F70] font-mono text-[10px] font-bold">
                    OPEN FOR JOBS
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#8E877D]">
                  Single Source of Truth Verified
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="px-3 sm:px-4 py-2 rounded-xl bg-[#C75D38] hover:bg-[#B24E2B] text-white font-bold text-xs font-mono flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isDownloading ? 'Downloading...' : 'Download Resume'}</span>
              </button>

              <button
                onClick={handleCopyMarkdown}
                className="px-3 sm:px-3.5 py-2 rounded-xl bg-[#181A20] hover:bg-[#22252D] border border-[#2C2F3A] text-xs font-mono text-[#A8A196] flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy Plaintext"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#5C6B4E]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[#181A20] hover:bg-[#252832] border border-[#282B34] flex items-center justify-center text-[#DDD1C0] transition-colors ml-1 cursor-pointer"
                aria-label="Close Resume Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Styled Document Content Container */}
          <div className="p-5 sm:p-10 overflow-y-auto space-y-6 sm:space-y-8 bg-[#0E1013] text-[#DDD1C0] font-sans text-xs sm:text-sm print-document">
            {/* Resume Header */}
            <div className="border-b border-[#1E2028] pb-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-black text-[#F4F0E8] tracking-tight">
                    JISHA J
                  </h1>
                  <p className="font-mono text-xs text-[#C75D38] mt-1 font-bold">
                    MCA Student | Software Developer | Candidate
                  </p>
                  <p className="text-[#8E877D] text-xs mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#5C6B4E]" />
                    <span>Bengaluru, Karnataka, India (Open to Pan India Opportunities)</span>
                  </p>
                </div>

                <div className="flex flex-col text-xs font-mono text-[#A8A196] space-y-1 sm:text-right font-medium">
                  <a href={`mailto:${PORTFOLIO_DATA.profile.email}`} className="hover:text-[#F4F0E8] flex items-center sm:justify-end gap-1.5">
                    <Mail className="w-3 h-3 text-[#C75D38]" />
                    <span>{PORTFOLIO_DATA.profile.email}</span>
                  </a>
                  <a href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F0E8] flex items-center sm:justify-end gap-1.5">
                    <Linkedin className="w-3 h-3 text-[#5C6B4E]" />
                    <span>LinkedIn Profile</span>
                  </a>
                  <a href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F0E8] flex items-center sm:justify-end gap-1.5">
                    <Github className="w-3 h-3 text-[#DDD1C0]" />
                    <span>github.com/Jishaaaaa</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold">
                PROFILE SUMMARY
              </h2>
              <p className="text-[#A8A196] leading-relaxed text-xs sm:text-sm bg-[#13151A] p-4 rounded-xl border border-[#22242E]">
                {PORTFOLIO_DATA.profile.summary}
              </p>
            </div>

            {/* Education Table */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold">
                EDUCATION
              </h2>
              <div className="space-y-2">
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#13151A] border border-[#22242E] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-display font-bold text-sm text-[#F4F0E8]">{edu.degree}</span>
                      <p className="text-xs text-[#8E877D] font-mono">{edu.institution} {edu.details && `(${edu.details})`}</p>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs">
                      <span className="text-[#C4B49E]">{edu.year}</span>
                      <span className="px-2 py-0.5 rounded bg-[#181A20] text-[#F4F0E8] font-bold border border-[#282B34]">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Industrial Experience */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold">
                INDUSTRIAL INTERNSHIP
              </h2>
              {PORTFOLIO_DATA.experience.map((exp, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#13151A] border border-[#22242E] space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-display font-bold text-sm text-[#F4F0E8]">{exp.role}</span>
                      <span className="text-xs font-mono text-[#5C6B4E] ml-2 font-bold">— {exp.company}</span>
                    </div>
                    <span className="font-mono text-xs text-[#8E877D]">{exp.duration}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#A8A196] pl-4 list-disc">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Academic Projects */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold">
                PROJECTS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.projects.map((p, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#13151A] border border-[#22242E] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm text-[#F4F0E8]">{p.title}</span>
                      <span className="text-[10px] font-mono text-[#C4B49E]">{p.category}</span>
                    </div>
                    <p className="text-xs text-[#8E877D] font-mono">{p.technologies.join(', ')}</p>
                    <p className="text-xs text-[#A8A196] leading-snug">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold">
                TECHNICAL PROFICIENCY
              </h2>
              <div className="p-3.5 rounded-xl bg-[#13151A] border border-[#22242E] space-y-1.5 text-xs font-mono">
                <p><strong className="text-[#F4F0E8]">Languages & Core:</strong> <span className="text-[#A8A196]">Python, SQL, HTML, CSS, C, Java (Intermediate), Kotlin, PHP, .NET, Django.</span></p>
                <p><strong className="text-[#F4F0E8]">Concepts & Tools:</strong> <span className="text-[#A8A196]">Data Structures & Algorithms, Agile Engineering, MongoDB, Data Analytics, Cloud Security, Microsoft Excel.</span></p>
              </div>
            </div>

            {/* Languages Known */}
            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C75D38] font-bold">
                LANGUAGES KNOWN
              </h2>
              <div className="p-3.5 rounded-xl bg-[#13151A] border border-[#22242E] flex flex-wrap gap-3 text-xs font-mono">
                <span className="text-[#F4F0E8]">English (Proficient)</span>
                <span className="text-[#6B655D]">•</span>
                <span className="text-[#F4F0E8]">Tamil (Intermediate)</span>
                <span className="text-[#6B655D]">•</span>
                <span className="text-[#F4F0E8]">Kannada</span>
                <span className="text-[#6B655D]">•</span>
                <span className="text-[#F4F0E8]">Hindi</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
