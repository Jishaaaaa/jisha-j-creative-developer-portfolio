import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Linkedin, 
  Github, 
  FileText, 
  Send, 
  Check, 
  Copy, 
  ArrowRight,
  AlertCircle,
  Camera,
  ExternalLink,
  Sparkles,
  User,
  MessageSquare,
  X,
  Loader2
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PORTRAIT_IMAGE } from '../assets/portraitBase64';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copiedFormattedText, setCopiedFormattedText] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr.trim());
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!senderName.trim()) {
      setErrorMessage('Please enter your name or organization title.');
      return;
    }

    if (!senderEmail.trim() || !validateEmail(senderEmail)) {
      setErrorMessage('Please enter a valid email address so Jisha can reply to you.');
      return;
    }

    if (!subject.trim()) {
      setErrorMessage('Please enter a subject or role title.');
      return;
    }

    if (!message.trim()) {
      setErrorMessage('Please write your message before sending.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    const recipient = PORTFOLIO_DATA.profile.email;
    const fullBody = `Hello Jisha,

Sender: ${senderName.trim()}
Reply-To: ${senderEmail.trim()}

Message:
${message.trim()}

---
Sent via Portfolio Inquiry Form`;

    const encodedSubject = encodeURIComponent(subject.trim());
    const encodedBody = encodeURIComponent(fullBody);
    const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Attempt launching user's default mail application
      try {
        window.location.href = mailtoUrl;
      } catch (err) {
        console.warn('Mailto link trigger fallback:', err);
      }
    }, 600);
  };

  const handleCopyFormattedText = () => {
    const fullBody = `Subject: ${subject.trim()}\n\nFrom: ${senderName.trim()} (${senderEmail.trim()})\n\nMessage:\n${message.trim()}`;
    navigator.clipboard.writeText(fullBody);
    setCopiedFormattedText(true);
    setTimeout(() => setCopiedFormattedText(false), 2500);
  };

  const handleOpenGmailWeb = () => {
    const recipient = PORTFOLIO_DATA.profile.email;
    const fullBody = `Hello Jisha,\n\nSender: ${senderName.trim()}\nReply-To: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`;
    const encodedSubject = encodeURIComponent(subject.trim());
    const encodedBody = encodeURIComponent(fullBody);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodedSubject}&body=${encodedBody}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setSenderName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
    setShowSuccessModal(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative bg-transparent text-[#F4F0E8] overflow-hidden border-t border-[#1B1D24]/40">
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#191B21_1px,transparent_1px),linear-gradient(to_bottom,#191B21_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none opacity-30 -z-10" />

      {/* Atmospheric ambient glows */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C75D38]/[0.03] rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
            08 // CONTACT & OPPORTUNITIES
          </span>
          <div className="h-px w-16 bg-[#2E313C]" />
        </div>

        {/* Oversized CTA Headline */}
        <div className="mb-10 sm:mb-12 overflow-visible">
          <h2 className="font-display font-black text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-[#F4F0E8] tracking-tighter leading-[0.92] text-left max-w-full break-words">
            LET'S BUILD SOMETHING.
          </h2>
          <p className="text-[#DDD1C0] font-mono text-xs sm:text-sm mt-3 flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5C6B4E] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5C6B4E]"></span>
            </span>
            <span>Open for Immediate Hiring, Full-Time Roles & Pan-India Relocation</span>
          </p>
        </div>

        {/* Quick Contact & Credentials Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8 sm:mb-10">
          
          {/* Direct Email with Quick Copy */}
          <div className="p-4 rounded-xl bg-[#13151A] border border-[#22242E] flex items-center justify-between">
            <div className="flex items-center gap-2.5 truncate mr-2">
              <Mail className="w-4 h-4 text-[#C75D38] shrink-0" />
              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                data-cursor="EMAIL"
                className="font-mono text-xs text-[#F4F0E8] font-bold hover:text-[#C75D38] transition-colors truncate"
              >
                {PORTFOLIO_DATA.profile.email}
              </a>
            </div>
            <button
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="p-1.5 rounded-lg bg-[#181A20] hover:bg-[#22252C] text-[#DDD1C0] transition-colors shrink-0"
              title="Copy email to clipboard"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#5C6B4E]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* LinkedIn Profile */}
          <a
            href={PORTFOLIO_DATA.profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="LINKEDIN"
            className="p-4 rounded-xl bg-[#13151A] border border-[#22242E] hover:border-[#C75D38]/60 flex items-center gap-2.5 text-xs font-mono text-[#DDD1C0] hover:text-[#F4F0E8] transition-all group"
          >
            <Linkedin className="w-4 h-4 text-[#C75D38] group-hover:scale-110 transition-transform" />
            <span className="font-bold">LinkedIn Profile</span>
          </a>

          {/* GitHub Archive */}
          <a
            href={PORTFOLIO_DATA.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GITHUB"
            className="p-4 rounded-xl bg-[#13151A] border border-[#22242E] hover:border-[#5C6B4E]/60 flex items-center gap-2.5 text-xs font-mono text-[#DDD1C0] hover:text-[#F4F0E8] transition-all group"
          >
            <Github className="w-4 h-4 text-[#5C6B4E] group-hover:scale-110 transition-transform" />
            <span className="font-bold">GitHub Archive</span>
          </a>

          {/* Full Resume Action */}
          <button
            onClick={onOpenResume}
            data-cursor="RESUME"
            className="p-4 rounded-xl bg-[#161820] border border-[#2B2E3A] hover:border-[#C4B49E] flex items-center justify-between text-xs font-mono text-[#DDD1C0] hover:text-[#F4F0E8] transition-all group"
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#C75D38]" />
              <span className="font-bold">Open Full Resume</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-[#5C6B4E] transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* MAIN BLOCK: [ CONTACT FORM ] - Centered, Full Width */}
        <div className="max-w-4xl mx-auto">
          
          {/* Send a Direct Message Form */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#13151A] border border-[#22242E] shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#1E2028]">
                <div>
                  <h3 className="font-display font-black text-2xl text-[#F4F0E8] tracking-tight">
                    Send a Direct Message / Opportunity Inquiry
                  </h3>
                  <p className="text-xs font-mono text-[#8E877D] mt-1">
                    Direct recipient: <span className="text-[#C75D38] font-bold">{PORTFOLIO_DATA.profile.email}</span>
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#181D17] border border-[#283626] font-mono text-[10px] text-[#7E8F70] font-bold hidden sm:inline uppercase">
                  DIRECT CHANNEL
                </span>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Sender Name */}
                  <div>
                    <label className="block text-xs font-mono text-[#DDD1C0] mb-1.5 uppercase font-bold flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#C75D38]" />
                      <span>Your Name / Company *</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Morgan (Tech Lead)"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#0E1013] border text-xs font-mono text-[#F4F0E8] placeholder-[#6B655D] focus:outline-none transition-colors ${
                        errorMessage && !senderName.trim()
                          ? 'border-[#C75D38] focus:border-[#C75D38]'
                          : 'border-[#1E2028] focus:border-[#C75D38]'
                      }`}
                    />
                  </div>

                  {/* Sender Email */}
                  <div>
                    <label className="block text-xs font-mono text-[#DDD1C0] mb-1.5 uppercase font-bold flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#5C6B4E]" />
                      <span>Your Email Address *</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. alex@company.com"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#0E1013] border text-xs font-mono text-[#F4F0E8] placeholder-[#6B655D] focus:outline-none transition-colors ${
                        errorMessage && (!senderEmail.trim() || !validateEmail(senderEmail))
                          ? 'border-[#C75D38] focus:border-[#C75D38]'
                          : 'border-[#1E2028] focus:border-[#C75D38]'
                      }`}
                    />
                  </div>
                </div>

                {/* Subject Line */}
                <div>
                  <label className="block text-xs font-mono text-[#DDD1C0] mb-1.5 uppercase font-bold flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C4B49E]" />
                    <span>Subject / Role Title *</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Developer Opportunity / Interview Request"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#0E1013] border text-xs font-mono text-[#F4F0E8] placeholder-[#6B655D] focus:outline-none transition-colors ${
                      errorMessage && !subject.trim()
                        ? 'border-[#C75D38] focus:border-[#C75D38]'
                        : 'border-[#1E2028] focus:border-[#C75D38]'
                    }`}
                  />
                </div>

                {/* Message Body */}
                <div>
                  <label className="block text-xs font-mono text-[#DDD1C0] mb-1.5 uppercase font-bold">
                    Message / Opportunity Overview *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Hello Jisha, we reviewed your portfolio and credentials and would love to connect with you regarding a software engineering role..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#0E1013] border text-xs font-mono text-[#F4F0E8] placeholder-[#6B655D] focus:outline-none transition-colors ${
                      errorMessage && !message.trim()
                        ? 'border-[#C75D38] focus:border-[#C75D38]'
                        : 'border-[#1E2028] focus:border-[#C75D38]'
                    }`}
                  />
                </div>

                {/* Validation Error Banner */}
                <AnimatePresence>
                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="p-3.5 rounded-xl bg-[#231512] border border-[#4D241C] flex items-center gap-2.5 text-xs font-mono text-[#E58369]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#C75D38] shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#7A7368]">
                    Sends to: <strong className="text-[#DDD1C0]">jishajain1@gmail.com</strong>
                  </span>
                  
                  {/* Real Working SEND MESSAGE Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor="SEND"
                    className="group px-8 py-4 rounded-xl bg-[#C75D38] hover:bg-[#B24E2B] active:bg-[#963B1C] text-white font-mono text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-[#C75D38]/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>PREPARING MESSAGE...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND MESSAGE</span>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

      {/* Interactive Success Dispatch Modal Dialog */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl p-5 sm:p-8 rounded-2xl bg-[#13151A] border border-[#2D303B] shadow-2xl space-y-5 text-[#F4F0E8] max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between pb-4 border-b border-[#232630]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#182118] border border-[#2B3B2B] flex items-center justify-center text-[#5C6B4E]">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-xl text-[#F4F0E8]">
                      Message Prepared & Ready!
                    </h3>
                    <p className="font-mono text-xs text-[#5C6B4E]">
                      Default mail application triggered for {PORTFOLIO_DATA.profile.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="p-1.5 rounded-lg bg-[#181A20] text-[#8E877D] hover:text-[#F4F0E8] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message Details Preview */}
              <div className="p-4 rounded-xl bg-[#0E1013] border border-[#1E2028] font-mono text-xs space-y-2">
                <div className="flex justify-between text-[#8E877D]">
                  <span>To: <strong className="text-[#F4F0E8]">{PORTFOLIO_DATA.profile.email}</strong></span>
                  <span>From: <strong className="text-[#F4F0E8]">{senderName}</strong></span>
                </div>
                <div className="text-[#C4B49E] font-bold border-b border-[#1A1C23] pb-2">
                  Subject: {subject}
                </div>
                <div className="text-[#A8A196] max-h-32 overflow-y-auto whitespace-pre-wrap pt-1 leading-relaxed">
                  {message}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <p className="text-xs font-mono text-[#8E877D]">
                  If your mail application didn't launch automatically, choose an option below:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={handleOpenGmailWeb}
                    className="px-4 py-3 rounded-xl bg-[#C75D38] hover:bg-[#B24E2B] text-white font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Compose in Gmail Web</span>
                  </button>

                  <button
                    onClick={handleCopyFormattedText}
                    className="px-4 py-3 rounded-xl bg-[#181A20] hover:bg-[#22252C] border border-[#2B2E38] text-[#DDD1C0] font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 transition-all"
                  >
                    {copiedFormattedText ? (
                      <>
                        <Check className="w-4 h-4 text-[#5C6B4E]" />
                        <span>Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#C4B49E]" />
                        <span>Copy Message Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Close / Send Another Button */}
              <div className="pt-3 border-t border-[#232630] flex justify-end">
                <button
                  onClick={resetForm}
                  className="px-5 py-2.5 rounded-xl bg-[#181A20] hover:bg-[#232630] text-xs font-mono text-[#DDD1C0] font-bold uppercase transition-colors"
                >
                  Close & Send Another
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
};
