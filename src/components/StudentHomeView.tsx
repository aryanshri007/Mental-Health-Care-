import React, { useState } from 'react';
import {
  PenLine,
  Sparkles,
  Heart,
  MessageCircle,
  Bookmark,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Filter,
  Share2,
} from 'lucide-react';
import { Question, Counselor } from '../types';

interface StudentHomeViewProps {
  questions: Question[];
  counselors: Counselor[];
  onOpenAskModal: () => void;
  onOpenAIModal: () => void;
  onSelectQuestion: (question: Question) => void;
  onToggleLike: (questionId: string) => void;
  onToggleSave: (questionId: string) => void;
  onSelectCounselor: (counselor: Counselor) => void;
  onViewAllCounselors: () => void;
  selectedTag: string;
  onSelectTag: (tag: string) => void;
}

export const StudentHomeView: React.FC<StudentHomeViewProps> = ({
  questions,
  counselors,
  onOpenAskModal,
  onOpenAIModal,
  onSelectQuestion,
  onToggleLike,
  onToggleSave,
  onSelectCounselor,
  onViewAllCounselors,
  selectedTag,
  onSelectTag,
}) => {
  const [filterMode, setFilterMode] = useState<'latest' | 'trending'>('latest');
  const [visibleCount, setVisibleCount] = useState(4);

  const topics = ['All Topics', 'Anxiety', 'Stress', 'Burnout', 'Academics', 'Roommates', 'Relationships', 'Health'];

  const filteredQuestions = questions
    .filter((q) => {
      if (selectedTag === 'All Topics' || !selectedTag) return true;
      return q.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
    })
    .sort((a, b) => {
      if (filterMode === 'trending') return b.likes - a.likes;
      return 0; // default order
    });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner matching Image 3 with soft green glowing ambient backdrop */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E2F5EC] via-[#EBF7F1] to-[#D5EFE3] p-8 md:p-10 border border-[#D1ECDF] shadow-xs">
        {/* Subtle decorative background watermarks */}
        <div className="absolute right-0 top-0 -mt-10 -mr-10 w-96 h-96 bg-gradient-to-br from-[#98F0C6]/40 to-[#52B895]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-12 bottom-6 opacity-15 hidden lg:block pointer-events-none">
          <div className="w-56 h-36 border border-[#145344] rounded-2xl p-4 transform rotate-6 bg-white/40 backdrop-blur-xs">
            <div className="text-xs font-bold text-[#145344]">Meditation Sessions</div>
            <div className="w-full bg-[#145344]/20 h-2 rounded mt-2"></div>
            <div className="w-3/4 bg-[#145344]/20 h-2 rounded mt-1.5"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-[#CDE8DC] text-xs font-semibold text-[#145344] tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            A Safe Space For Students
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D3B2F] tracking-tight leading-[1.15]">
            You don't have to figure it out alone.
          </h1>

          <p className="text-[#335C50] text-sm sm:text-base leading-relaxed font-normal">
            A judgment-free community where you can share your thoughts, get support from peers, and connect with verified mental health professionals.
          </p>

          {/* Action Buttons matching screenshot */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="hero-ask-btn"
              onClick={onOpenAskModal}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0E4336] hover:bg-[#093026] text-white text-sm font-semibold rounded-full shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              <PenLine className="w-4 h-4" />
              <span>Ask Anonymously</span>
            </button>

            <button
              id="hero-ai-btn"
              onClick={onOpenAIModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/90 hover:bg-white text-[#0E4336] text-sm font-semibold rounded-full border border-[#CCE8DC] shadow-2xs hover:shadow-xs transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-[#10B981]" />
              <span>Talk to AI Support</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid: Left Discussions Feed & Right Counselors Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): What are students asking? */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
            <div>
              <h2 className="text-2xl font-bold text-[#0E3D30] font-heading">
                What are students asking?
              </h2>
              <p className="text-sm text-[#52796F]">Real conversations, real support.</p>
            </div>

            {/* Filter Toggle: Latest / Trending */}
            <div className="flex items-center bg-[#EDF4F0] p-1 rounded-full border border-[#DCE8E1] self-start sm:self-auto">
              <button
                id="filter-latest-btn"
                onClick={() => setFilterMode('latest')}
                className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all ${
                  filterMode === 'latest'
                    ? 'bg-white text-[#0E4336] shadow-xs'
                    : 'text-[#52796F] hover:text-[#0E4336]'
                }`}
              >
                Latest
              </button>
              <button
                id="filter-trending-btn"
                onClick={() => setFilterMode('trending')}
                className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all ${
                  filterMode === 'trending'
                    ? 'bg-white text-[#0E4336] shadow-xs'
                    : 'text-[#52796F] hover:text-[#0E4336]'
                }`}
              >
                Trending
              </button>
            </div>
          </div>

          {/* Topic Chips Carousel */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {topics.map((topic) => {
              const isSelected = selectedTag === topic || (!selectedTag && topic === 'All Topics');
              return (
                <button
                  key={topic}
                  onClick={() => onSelectTag(topic === 'All Topics' ? '' : topic)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-[#0E4336] text-white shadow-xs'
                      : 'bg-white text-[#4A6B60] border border-[#E2ECE6] hover:bg-[#F0F6F2]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {/* Questions Feed Cards */}
          <div className="space-y-4">
            {filteredQuestions.slice(0, visibleCount).map((q) => (
              <article
                key={q.id}
                id={`question-card-${q.id}`}
                className="bg-white rounded-2xl p-6 border border-[#E5EFE9] hover:border-[#BFE5D4] transition-all hover:shadow-sm space-y-4"
              >
                {/* Post Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {/* Anonymous Student Avatar Icon */}
                    <div className="w-10 h-10 rounded-full bg-[#E5F6EE] flex items-center justify-center text-[#10B981] font-bold text-sm border border-[#CCEFE0]">
                      <span className="text-xs text-[#0E513F]">#</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1E293B]">
                          {q.author.name}
                        </span>
                        {q.author.university && (
                          <span className="text-xs text-[#64748B] hidden sm:inline">
                            • {q.author.university}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#94A3B8]">{q.timeAgo}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {q.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${
                          tag === 'ANXIETY'
                            ? 'bg-[#E1F7EC] text-[#0A5C44]'
                            : tag === 'BURNOUT'
                            ? 'bg-[#D1F7E2] text-[#085A3F]'
                            : tag === 'ACADEMICS'
                            ? 'bg-[#E2E8F0] text-[#334155]'
                            : 'bg-[#EFF6FF] text-[#1E40AF]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Question Title & Content */}
                <div
                  className="cursor-pointer group space-y-2"
                  onClick={() => onSelectQuestion(q)}
                >
                  <h3 className="text-lg font-bold text-[#0F2922] group-hover:text-[#10B981] transition-colors leading-snug">
                    {q.title}
                  </h3>
                  <p className="text-sm text-[#475569] line-clamp-3 leading-relaxed">
                    {q.content}
                  </p>
                </div>

                {/* Verified Counselor Answer Box (Image 3 Feature) */}
                {q.verifiedAnswer && (
                  <div className="mt-4 p-4 rounded-xl bg-[#F4FAF6] border-l-4 border-[#10B981] space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={q.verifiedAnswer.counselorAvatar}
                        alt={q.verifiedAnswer.counselorName}
                        className="w-7 h-7 rounded-full object-cover border border-emerald-300"
                      />
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#0E4336]">
                          {q.verifiedAnswer.counselorName}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Verified Counselor
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[#334155] italic leading-relaxed pl-1">
                      "{q.verifiedAnswer.content}"
                    </p>
                    <button
                      onClick={() => onSelectQuestion(q)}
                      className="text-xs font-semibold text-[#0E513F] hover:text-[#063125] inline-flex items-center gap-1 hover:underline pt-1"
                    >
                      <span>Read full response</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Post Footer Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-[#F1F6F3] text-xs text-[#64748B]">
                  <div className="flex items-center gap-4">
                    <button
                      id={`like-btn-${q.id}`}
                      onClick={() => onToggleLike(q.id)}
                      className={`flex items-center gap-1.5 font-medium transition-colors ${
                        q.isLiked ? 'text-rose-600' : 'hover:text-[#0E4336]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          q.isLiked ? 'fill-rose-500 text-rose-500' : ''
                        }`}
                      />
                      <span>{q.likes}</span>
                    </button>

                    <button
                      onClick={() => onSelectQuestion(q)}
                      className="flex items-center gap-1.5 hover:text-[#0E4336] font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{q.repliesCount} replies</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id={`save-btn-${q.id}`}
                      onClick={() => onToggleSave(q.id)}
                      className={`p-1.5 rounded-lg hover:bg-[#F1F6F3] transition-colors ${
                        q.isSaved ? 'text-[#0E4336]' : 'text-[#94A3B8] hover:text-[#0E4336]'
                      }`}
                      title={q.isSaved ? 'Saved' : 'Save post'}
                    >
                      <Bookmark className={`w-4 h-4 ${q.isSaved ? 'fill-[#0E4336]' : ''}`} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < filteredQuestions.length && (
            <div className="pt-2 text-center">
              <button
                id="load-more-discussions-btn"
                onClick={() => setVisibleCount((prev) => prev + 3)}
                className="w-full py-3 bg-[#EEF5F1] hover:bg-[#E2ECE6] text-[#0E4336] text-xs font-bold rounded-xl transition-all"
              >
                Load More Discussions
              </button>
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Talk to a Professional & How MindSetu Works */}
        <div className="lg:col-span-4 space-y-6">
          {/* Talk to a Professional Section */}
          <div className="bg-white rounded-3xl p-5 border border-[#E5EFE9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0E3D30] font-heading">
                Talk to a Professional
              </h3>
              <button
                onClick={onViewAllCounselors}
                className="text-xs font-semibold text-[#0E513F] hover:underline"
              >
                View all counselors
              </button>
            </div>

            <div className="space-y-3">
              {counselors.slice(0, 2).map((counselor) => (
                <div
                  key={counselor.id}
                  id={`counselor-card-${counselor.id}`}
                  onClick={() => onSelectCounselor(counselor)}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#EFF7F2] border border-[#E8F0EB] cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={counselor.avatar}
                      alt={counselor.name}
                      className="w-11 h-11 rounded-xl object-cover border border-[#D5EADB]"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-[#1E293B] group-hover:text-[#0E4336]">
                        {counselor.name}
                      </h4>
                      <p className="text-[11px] text-[#64748B] line-clamp-1">
                        {counselor.specialty}
                      </p>
                    </div>
                  </div>

                  <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center border border-[#D8E6DE] text-[#0E4336] group-hover:bg-[#0E4336] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How MindSetu Works (Dark Green Forest Box from Image 3) */}
          <div className="bg-[#145041] rounded-3xl p-6 text-white space-y-5 shadow-xs relative overflow-hidden">
            {/* Subtle background brain watermark */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-4 translate-y-4">
              <svg width="140" height="140" viewBox="0 0 160 120" fill="white">
                <path d="M 68 60 C 68 88 48 108 26 102 C 6 96 2 72 2 54 C 2 30 18 10 42 12 C 64 14 68 36 68 60 Z" />
              </svg>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold font-heading text-white">
                How MindSetu Works
              </h3>
              <p className="text-xs text-[#A8D8C9]">
                Safe, verified, and tailored for campus life.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#206856] text-[#A2F1C6] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </div>
                <p className="text-xs text-[#D8EFE7] leading-relaxed">
                  Ask questions or share thoughts completely anonymously.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#206856] text-[#A2F1C6] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </div>
                <p className="text-xs text-[#D8EFE7] leading-relaxed">
                  Get support from peers who understand what you're going through.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#206856] text-[#A2F1C6] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </div>
                <p className="text-xs text-[#D8EFE7] leading-relaxed">
                  Receive insights from verified mental health professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
