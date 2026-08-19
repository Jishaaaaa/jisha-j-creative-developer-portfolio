import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Search, 
  Check, 
  ShieldCheck, 
  ExternalLink,
  Tag
} from 'lucide-react';
import { Card3D } from './Card3D';
import { PORTFOLIO_DATA, Certification } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Security', 'AI & ML', 'Development', 'Cloud & Data', 'Methodology'];

  const filteredCertifications = PORTFOLIO_DATA.certifications.filter((cert) => {
    const matchesSearch =
      cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || cert.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="certifications" className="py-16 sm:py-24 relative bg-transparent text-[#F4F0E8] border-b border-[#1E2026]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-[#C75D38] uppercase tracking-widest font-bold">
                07 / VERIFIED CREDENTIALS
              </span>
              <div className="h-px w-12 bg-[#2E313C]" />
            </div>
            <h2 className="font-display font-black text-2xl xs:text-3xl sm:text-5xl md:text-6xl text-[#F4F0E8] tracking-tight">
              11 Professional Certifications
            </h2>
          </div>

          {/* Search Input & Category Filters */}
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#7A7368] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search credential or issuer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl bg-[#13151A] border border-[#22242E] text-xs font-mono text-[#F4F0E8] placeholder-[#6B655D] focus:outline-none focus:border-[#C75D38] w-full"
              />
            </div>
          </div>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 mb-8 max-w-full overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#C75D38] text-white font-bold'
                  : 'bg-[#13151A] text-[#8E877D] hover:text-[#F4F0E8] border border-[#22242E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCertifications.map((cert, idx) => (
            <Card3D key={cert.id} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-5 rounded-2xl bg-[#13151A]/85 backdrop-blur-xl border border-[#22242E] hover:border-[#383B48] transition-all flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#7A7368] mb-2 pb-2 border-b border-[#1E2028]">
                    <span className="text-[#C4B49E] font-bold">{cert.category}</span>
                    <span>{cert.year}</span>
                  </div>

                  <h3 className="font-display font-bold text-base text-[#F4F0E8] leading-snug mb-1">
                    {cert.name}
                  </h3>
                  <p className="font-mono text-xs text-[#5C6B4E]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[#1C1E25] flex items-center justify-between text-[11px] font-mono text-[#6B655D]">
                  <span className="flex items-center gap-1 text-[#5C6B4E]">
                    <Check className="w-3 h-3" />
                    <span>Single Source Verified</span>
                  </span>
                  <span className="text-[#8E877D]">ID #{cert.id}</span>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
};
