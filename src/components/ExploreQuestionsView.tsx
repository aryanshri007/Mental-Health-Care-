import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  ShieldCheck,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  SlidersHorizontal,
  Flame,
  HelpCircle,
  BookOpen,
  X,
} from 'lucide-react';
import { Question } from '../types';

interface ExploreQuestionsViewProps {
  questions: Question[];
  onOpenAskModal: () => void;
  onOpenAIModal: () => void;
  onSelectQuestion: (question: Question) => void;
  onToggleLike: (questionId: string) => void;
  onToggleSave: (questionId: string) => void;
}

export const ExploreQuestionsView: React.FC<ExploreQuestionsViewProps> = ({
  questions,
  onOpenAskModal,
  onOpenAIModal,
  onSelectQuestion,
  onToggleLike,
  onToggleSave,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'verified' | 'pending' | 'trending' | 'helpful'
  >('all');
  const [selectedUniversity, setSelectedUniversity] = useState('All Campuses');
  const [sortBy, setSortBy] = useState<'newest' | 'likes' | 'replies'>('newest');
  const [copiedToastId, setCopiedToastId] = useState<string | null>(null);

  const topicsList = [
    { label: 'All Topics', count: questions.length },
    {
      label: 'Anxiety',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'anxiety')
      ).length,
    },
    {
      label: 'Academics',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'academics')
      ).length,
    },
    {
      label: 'Burnout',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'burnout')
      ).length,
    },
    {
      label: 'Stress',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'stress')
      ).length,
    },
    {
      label: 'Roommates',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'roommates')
      ).length,
    },
    {
      label: 'Relationships',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'relationships')
      ).length,
    },
    {
      label: 'Sleep',
      count: questions.filter((q) =>
        q.tags.some((t) => t.toLowerCase() === 'sleep')
      ).length,
    },
  ];

  const universities = [
    'All Campuses',
    'University of Michigan',
    'NYU',
    'UC Berkeley',
    'UT Austin',
    'Columbia University',
    'UCLA',
    'Stanford University',
  ];

  const filteredQuestions = useMemo(() => {
    return questions
      .filter((q) => {
        // Text Search
        if (searchQuery.trim()) {
          const s = searchQuery.toLowerCase();
          const matchesTitle = q.title.toLowerCase().includes(s);
          const matchesContent = q.content.toLowerCase().includes(s);
          const matchesTag = q.tags.some((t) => t.toLowerCase().includes(s));
          const matchesUni = q.author.university?.toLowerCase().includes(s);
          const matchesAnswer = q.verifiedAnswer?.content.toLowerCase().includes(s);
          if (
            !matchesTitle &&
            !matchesContent &&
            !matchesTag &&
            !matchesUni &&
            !matchesAnswer
          ) {
            return false;
          }
        }

        // Topic Filter
        if (selectedTopic !== 'All Topics') {
          if (
            !q.tags.some((t) => t.toLowerCase() === selectedTopic.toLowerCase())
          ) {
            return false;
          }
        }

        // University Filter
        if (selectedUniversity !== 'All Campuses') {
          if (
            !q.author.university ||
            !q.author.university.toLowerCase().includes(selectedUniversity.toLowerCase())
          ) {
            return false;
          }
        }

        // Status Filter
        if (statusFilter === 'verified' && !q.verifiedAnswer) return false;
        if (statusFilter === 'pending' && q.verifiedAnswer) return false;
        if (statusFilter === 'helpful' && q.likes < 15) return false;
        if (statusFilter === 'trending' && q.repliesCount < 4) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'likes') return b.likes - a.likes;
        if (sortBy === 'replies') return b.repliesCount - a.repliesCount;
        return 0; // Default order
      });
  }, [questions, searchQuery, selectedTopic, selectedUniversity, statusFilter, sortBy]);

  const handleShare = (e: React.MouseEvent, qId: string) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(window.location.href);
    setCopiedToastId(qId);
    setTimeout(() => setCopiedToastId(null), 2000);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('All Topics');
    setStatusFilter('all');
    setSelectedUniversity('All Campuses');
    setSortBy('newest');
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Dedicated Explore Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0C382D] via-[#124B3D] to-[#1E6754] p-8 md:p-10 text-white shadow-md">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-80 h-80 bg-[#48DF9E]/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-[#A2F1C6] border border-white/10">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Community Knowledge Base • Verified Guidance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight leading-tight">
            Explore Student Questions & Discussions
          </h1>

          <p className="text-sm text-[#C9EDE0] max-w-2xl leading-relaxed">
            Browse genuine questions asked anonymously by university students, clinical coping frameworks answered by licensed counselors, and empathetic peer discussions.
          </p>

          {/* Search Bar in Hero */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#89A89C] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, symptom, university, or keyword (e.g. 'finals panic', 'roommate')..."
                className="w-full pl-11 pr-10 py-3.5 bg-white text-xs text-[#0F2922] font-medium placeholder-[#718E84] rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#5CE1A6]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={onOpenAskModal}
              className="px-6 py-3.5 bg-[#5CE1A6] hover:bg-[#48DF9E] text-[#0A382C] text-xs font-extrabold rounded-2xl shadow-sm transition-all whitespace-nowrap flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Ask Anonymously</span>
            </button>
          </div>
        </div>
      </section>

      {/* Curated Topic Spotlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => {
            setSelectedTopic('Academics');
            setStatusFilter('verified');
          }}
          className="p-5 rounded-2xl bg-white border border-[#E5ECE8] hover:border-[#98F0C6] hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#0E4336] bg-[#E8F8F0] px-2.5 py-1 rounded-full">
              Academics & GPA
            </span>
            <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0E4336] group-hover:translate-x-1 transition-all" />
          </div>
          <h4 className="text-sm font-bold text-[#0F2922]">
            Exam Panic & Impostor Syndrome
          </h4>
          <p className="text-xs text-[#64748B] line-clamp-2">
            Clinical reframing guides for thesis deadlines, midterms, and perfectionism.
          </p>
        </div>

        <div
          onClick={() => {
            setSelectedTopic('Anxiety');
            setStatusFilter('verified');
          }}
          className="p-5 rounded-2xl bg-white border border-[#E5ECE8] hover:border-[#98F0C6] hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#0E4336] bg-[#E8F8F0] px-2.5 py-1 rounded-full">
              Somatic Relief
            </span>
            <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0E4336] group-hover:translate-x-1 transition-all" />
          </div>
          <h4 className="text-sm font-bold text-[#0F2922]">
            Anxiety & Panic Attack Tools
          </h4>
          <p className="text-xs text-[#64748B] line-clamp-2">
            Grounding vagus nerve practices and quick 4-7-8 de-escalation cycles.
          </p>
        </div>

        <div
          onClick={() => {
            setSelectedTopic('Roommates');
            setStatusFilter('all');
          }}
          className="p-5 rounded-2xl bg-white border border-[#E5ECE8] hover:border-[#98F0C6] hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#0E4336] bg-[#E8F8F0] px-2.5 py-1 rounded-full">
              Campus Life
            </span>
            <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0E4336] group-hover:translate-x-1 transition-all" />
          </div>
          <h4 className="text-sm font-bold text-[#0F2922]">
            Roommates & Boundary Setting
          </h4>
          <p className="text-xs text-[#64748B] line-clamp-2">
            How to resolve living conflicts respectfully without escalating tension.
          </p>
        </div>
      </div>

      {/* Multi-tier Filter Toolbar */}
      <div className="bg-white rounded-3xl p-5 border border-[#E5ECE8] space-y-4 shadow-2xs">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0F4F2] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'all'
                  ? 'bg-[#0E4336] text-white shadow-xs'
                  : 'bg-[#F8FAF9] text-[#52796F] hover:bg-[#EFF6F2]'
              }`}
            >
              All Discussions ({questions.length})
            </button>

            <button
              onClick={() => setStatusFilter('verified')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                statusFilter === 'verified'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Counselor Verified ({questions.filter((q) => q.verifiedAnswer).length})</span>
            </button>

            <button
              onClick={() => setStatusFilter('trending')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                statusFilter === 'trending'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>Trending Discussions</span>
            </button>

            <button
              onClick={() => setStatusFilter('helpful')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                statusFilter === 'helpful'
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>Top Helpful (15+ Likes)</span>
            </button>
          </div>

          {/* Quick Stats on Matching items */}
          <div className="text-xs text-[#64748B] font-medium">
            Showing <strong className="text-[#0E4336]">{filteredQuestions.length}</strong> questions
          </div>
        </div>

        {/* Topic Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {topicsList.map((t) => (
            <button
              key={t.label}
              onClick={() => setSelectedTopic(t.label)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedTopic === t.label
                  ? 'bg-[#0E4336] text-white shadow-xs'
                  : 'bg-[#F4FAF6] text-[#295649] border border-[#D5EFE3] hover:bg-[#E2F5EC]'
              }`}
            >
              <span>{t.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  selectedTopic === t.label
                    ? 'bg-white/20 text-white'
                    : 'bg-[#CBEFE0] text-[#0E4336]'
                }`}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Sub-Filters: Campus & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <GraduationCap className="w-4 h-4 text-[#0E4336]" />
              <select
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                aria-label="Filter by university campus"
                className="px-3 py-1.5 bg-[#F8FAF9] text-xs font-semibold text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:outline-none"
              >
                {universities.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0E4336]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'likes' | 'replies')}
                aria-label="Sort discussions"
                className="px-3 py-1.5 bg-[#F8FAF9] text-xs font-semibold text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:outline-none"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="likes">Sort: Most Helpful (Likes)</option>
                <option value="replies">Sort: Most Replied</option>
              </select>
            </div>
          </div>

          {(searchQuery ||
            selectedTopic !== 'All Topics' ||
            statusFilter !== 'all' ||
            selectedUniversity !== 'All Campuses') && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Questions Grid */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E5ECE8] space-y-4 shadow-2xs">
          <div className="w-14 h-14 rounded-full bg-[#E8F8F0] flex items-center justify-center text-[#0E4336] mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-base font-bold text-[#0F2922]">
              No questions matched your search or filters
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              We couldn't find any questions for "{searchQuery || selectedTopic}". Would you like to post this question anonymously or speak with an AI assistant?
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handleResetFilters}
              className="px-4 py-2.5 bg-[#F8FAF9] hover:bg-[#EFF6F2] text-[#0E4336] text-xs font-bold rounded-xl border border-[#DCE8E1]"
            >
              Clear All Filters
            </button>
            <button
              onClick={onOpenAskModal}
              className="px-5 py-2.5 bg-[#0E4336] hover:bg-[#083026] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              Post This Question Anonymously
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => (
            <article
              key={q.id}
              onClick={() => onSelectQuestion(q)}
              className="bg-white rounded-3xl p-6 border border-[#E5ECE8] hover:border-[#98F0C6] shadow-2xs hover:shadow-xs transition-all cursor-pointer space-y-4"
            >
              {/* Header Info */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#E8F8F0] text-[#0E4336] font-bold text-xs flex items-center justify-center shrink-0 border border-[#D5EFE3]">
                    {q.author.studentIdMasked ? '#' : 'ST'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#0F2922]">
                        {q.author.name}
                      </span>
                      {q.author.studentIdMasked && (
                        <span className="text-[10px] font-mono text-[#52796F] bg-[#F1F6F3] px-2 py-0.5 rounded">
                          {q.author.studentIdMasked}
                        </span>
                      )}
                      {q.author.university && (
                        <span className="text-[10px] font-semibold text-[#0E4336] bg-[#E8F8F0] px-2 py-0.5 rounded-full flex items-center gap-1">
                          <GraduationCap className="w-3 h-3 text-[#10B981]" />
                          {q.author.university}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#94A3B8]">{q.timeAgo}</span>
                  </div>
                </div>

                {/* Topic Badges */}
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {q.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#EDF7F2] text-[#0A5C44]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Question Content */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-[#0F2922] hover:text-[#0E4336] transition-colors leading-snug">
                  {q.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                  {q.content}
                </p>
              </div>

              {/* Verified Counselor Answer Box Snippet if available */}
              {q.verifiedAnswer ? (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#F2FAF6] to-[#EAF6F0] border border-[#CCE8DC] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={q.verifiedAnswer.counselorAvatar}
                        alt={q.verifiedAnswer.counselorName}
                        className="w-6 h-6 rounded-full object-cover border border-[#98F0C6]"
                      />
                      <span className="text-xs font-bold text-[#0A4839]">
                        {q.verifiedAnswer.counselorName}
                      </span>
                      <span className="text-[10px] text-[#52796F]">
                        • {q.verifiedAnswer.counselorTitle}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      Verified Advice
                    </span>
                  </div>

                  <p className="text-xs text-[#2A4E44] italic leading-relaxed line-clamp-2">
                    "{q.verifiedAnswer.content}"
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs text-[#64748B] bg-[#F8FAF9] p-2.5 rounded-xl border border-[#EDF3EF]">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Open for peer discussions & clinical review</span>
                </div>
              )}

              {/* Actions Footer */}
              <div className="pt-3 border-t border-[#F1F6F3] flex items-center justify-between text-xs text-[#64748B]">
                <div className="flex items-center gap-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLike(q.id);
                    }}
                    className={`flex items-center gap-1.5 font-bold transition-all px-2.5 py-1 rounded-lg ${
                      q.isLiked
                        ? 'text-rose-600 bg-rose-50'
                        : 'hover:text-rose-600 hover:bg-rose-50/50'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${q.isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                    />
                    <span>{q.likes}</span>
                  </button>

                  <button
                    onClick={() => onSelectQuestion(q)}
                    className="flex items-center gap-1.5 hover:text-[#0E4336] transition-colors px-2.5 py-1 rounded-lg hover:bg-gray-100"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{q.repliesCount} replies</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(q.id);
                    }}
                    className={`flex items-center gap-1.5 transition-colors px-2.5 py-1 rounded-lg ${
                      q.isSaved
                        ? 'text-[#0E4336] bg-[#E8F8F0] font-bold'
                        : 'hover:text-[#0E4336] hover:bg-gray-100'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${q.isSaved ? 'fill-[#0E4336] text-[#0E4336]' : ''}`}
                    />
                    <span className="hidden sm:inline">
                      {q.isSaved ? 'Saved' : 'Save'}
                    </span>
                  </button>

                  <button
                    onClick={(e) => handleShare(e, q.id)}
                    className="flex items-center gap-1.5 hover:text-[#0E4336] transition-colors px-2.5 py-1 rounded-lg hover:bg-gray-100 relative"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Share</span>
                    {copiedToastId === q.id && (
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0E4336] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap">
                        Link copied!
                      </span>
                    )}
                  </button>
                </div>

                <button
                  onClick={() => onSelectQuestion(q)}
                  className="font-bold text-[#0E4336] flex items-center gap-1 hover:underline"
                >
                  <span>Join Discussion</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Bottom CTA Card */}
      <section className="bg-gradient-to-r from-[#EAF6F0] to-[#DCF3E7] rounded-3xl p-8 border border-[#CCEADA] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E4336]">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            100% Anonymous & Secure
          </div>
          <h3 className="text-xl font-extrabold text-[#0D3B2F] font-heading">
            Can't find an answer to what you're feeling?
          </h3>
          <p className="text-xs text-[#41685C] max-w-lg">
            Post an anonymous question to the student community and verified campus counselors, or start an instant 1-on-1 session with our empathetic AI guide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onOpenAIModal}
            className="px-5 py-3 bg-white hover:bg-[#F4FAF7] text-[#0E4336] text-xs font-bold rounded-2xl border border-[#CCE8DC] shadow-xs transition-all"
          >
            Talk to AI Support
          </button>
          <button
            onClick={onOpenAskModal}
            className="px-6 py-3 bg-[#0E4336] hover:bg-[#072F24] text-white text-xs font-bold rounded-2xl shadow-xs transition-all"
          >
            Ask Anonymously Now
          </button>
        </div>
      </section>
    </div>
  );
};
