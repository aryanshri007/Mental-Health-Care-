import React, { useState } from 'react';
import { BookOpen, Clock, Tag, Search, ArrowRight, CheckCircle2, Bookmark } from 'lucide-react';
import { RESOURCES_LIST } from '../data/mockData';
import { Resource } from '../types';

export const ResourcesView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeArticle, setActiveArticle] = useState<Resource | null>(null);

  const categories = ['All', 'Academic Wellness', 'Somatic Techniques', 'Interpersonal', 'Burnout Recovery'];

  const filtered = RESOURCES_LIST.filter((r) => {
    if (selectedCategory !== 'All' && r.category !== selectedCategory) return false;
    if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#145344] to-[#1F7864] rounded-3xl p-8 text-white space-y-2 shadow-xs">
        <div className="text-xs font-bold text-[#98F0C6] uppercase tracking-wider">
          EVIDENCE-BASED COPING TOOLS
        </div>
        <h1 className="text-3xl font-extrabold font-heading">
          Student Mental Wellness Library
        </h1>
        <p className="text-sm text-[#CCEFE0] max-w-2xl">
          Clinical guides, mindfulness worksheets, and actionable scripts vetted by certified college counselors.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === c
                ? 'bg-[#0E4336] text-white shadow-xs'
                : 'bg-white text-[#4A6B60] border border-[#E2ECE6] hover:bg-[#F0F6F2]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((resource) => (
          <div
            key={resource.id}
            onClick={() => setActiveArticle(resource)}
            className="bg-white rounded-3xl p-6 border border-[#E5ECE8] shadow-2xs hover:border-[#98F0C6] transition-all cursor-pointer space-y-4 flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#E8F8F0] text-[#0A5C44]">
                  {resource.category}
                </span>
                <span className="text-xs text-[#94A3B8] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {resource.readTime}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#0F2922] group-hover:text-[#0E4336] transition-colors leading-snug">
                {resource.title}
              </h3>

              <p className="text-xs text-[#52796F] leading-relaxed line-clamp-3">
                {resource.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {resource.tags.map((t) => (
                  <span key={t} className="text-[10px] text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#F1F6F3] flex items-center justify-between text-xs font-semibold text-[#0E4336]">
              <span>By {resource.author}</span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl border border-[#D5EADB] overflow-hidden">
            <div className="p-6 bg-[#F8FAF9] border-b border-[#E5ECE8] flex items-center justify-between">
              <span className="text-xs font-bold text-[#0E4336] bg-[#E8F8F0] px-3 py-1 rounded-full">
                {activeArticle.category} • {activeArticle.readTime}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="text-xs text-gray-400 hover:text-gray-600 font-bold"
              >
                Close
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
              <h2 className="text-2xl font-bold text-[#0F2922] font-heading">
                {activeArticle.title}
              </h2>
              <div className="text-xs text-[#64748B] pb-3 border-b border-[#E5ECE8]">
                Author: {activeArticle.author} • Clinical Advisory Board
              </div>

              <div className="text-sm text-[#334155] leading-relaxed space-y-4">
                <p>{activeArticle.description}</p>
                <h4 className="font-bold text-[#0F2922] pt-2">Step 1: Cognitive Recognition</h4>
                <p>
                  When anxiety surges, note whether your internal narrative uses catastrophic distortion ("If I don't get an A, my future is ruined"). Acknowledge the thought without judgment: "I am having the thought that I must be perfect."
                </p>
                <h4 className="font-bold text-[#0F2922] pt-2">Step 2: Somatic Reset</h4>
                <p>
                  Perform a 4-7-8 breathing cycle: Inhale through the nose for 4 seconds, hold for 7 seconds, and exhale with a whoosh for 8 seconds. This physically stimulates the vagus nerve and lowers salivary cortisol.
                </p>
                <h4 className="font-bold text-[#0F2922] pt-2">Step 3: Micro-Action</h4>
                <p>
                  Instead of attempting 4 hours of study, commit to opening the document for just 5 minutes. Motivation follows action, not vice versa.
                </p>
              </div>
            </div>

            <div className="p-4 bg-[#F8FAF9] border-t border-[#E5ECE8] flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-[#0E4336] text-white text-xs font-bold rounded-xl"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
