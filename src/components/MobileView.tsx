import React, { useState } from 'react';
import {
  Home,
  Search,
  MessageSquarePlus,
  UserPlus,
  History,
  PenLine,
  Sparkles,
  Heart,
  MessageCircle,
  Bookmark,
  CheckCircle2,
  ArrowRight,
  Star,
  Share2,
  HelpCircle,
  Users,
  HeartHandshake,
  AlertOctagon,
  Bot,
  Send,
  Wind,
} from 'lucide-react';
import { MindSetuLogo } from './MindSetuLogo';
import { Question, Counselor } from '../types';

interface MobileViewProps {
  questions: Question[];
  counselors: Counselor[];
  onOpenAskModal: () => void;
  onOpenAIModal: () => void;
  onOpenCrisisModal: () => void;
  onSelectQuestion: (question: Question) => void;
  onToggleLike: (questionId: string) => void;
  onToggleSave: (questionId: string) => void;
  onSelectCounselor: (counselor: Counselor) => void;
  onViewAllCounselors: () => void;
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const MobileView: React.FC<MobileViewProps> = ({
  questions,
  counselors,
  onOpenAskModal,
  onOpenAIModal,
  onOpenCrisisModal,
  onSelectQuestion,
  onToggleLike,
  onToggleSave,
  onSelectCounselor,
  onViewAllCounselors,
  currentTab,
  onSelectTab,
}) => {
  const [mobileSearch, setMobileSearch] = useState('');
  const [mobileStatusFilter, setMobileStatusFilter] = useState<'all' | 'verified' | 'trending'>('all');
  const [selectedTag, setSelectedTag] = useState('All Topics');
  const topics = ['All Topics', 'Anxiety', 'Stress', 'Burnout', 'Academics', 'Roommates'];

  // Mobile AI Chat state
  const [mobileAiInput, setMobileAiInput] = useState('');
  const [mobileAiLoading, setMobileAiLoading] = useState(false);
  const [mobileAiMessages, setMobileAiMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: "Hi, I'm MindSetu AI Support. This is your safe, private sanctuary. How can I support you right now?",
    },
  ]);

  const handleSendMobileAi = async (text?: string) => {
    const query = text || mobileAiInput.trim();
    if (!query || mobileAiLoading) return;
    const newMsgs = [...mobileAiMessages, { role: 'user' as const, content: query }];
    setMobileAiMessages(newMsgs);
    setMobileAiInput('');
    setMobileAiLoading(true);

    try {
      const res = await fetch('/api/ai-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: query,
          messages: mobileAiMessages,
        }),
      });
      const data = await res.json();
      setMobileAiMessages([
        ...newMsgs,
        {
          role: 'assistant' as const,
          content: data.reply || "I'm listening and here for you. Take a slow breath.",
        },
      ]);
    } catch {
      setMobileAiMessages([
        ...newMsgs,
        {
          role: 'assistant' as const,
          content: "I hear you. Remember that whatever you are carrying, you don't have to carry it alone. Let's take a slow breath together.",
        },
      ]);
    } finally {
      setMobileAiLoading(false);
    }
  };

  const filteredQuestions = questions.filter((q) => {
    if (mobileSearch.trim()) {
      const s = mobileSearch.toLowerCase();
      const match =
        q.title.toLowerCase().includes(s) ||
        q.content.toLowerCase().includes(s) ||
        q.tags.some((t) => t.toLowerCase().includes(s));
      if (!match) return false;
    }
    if (selectedTag !== 'All Topics') {
      if (!q.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())) return false;
    }
    if (mobileStatusFilter === 'verified' && !q.verifiedAnswer) return false;
    if (mobileStatusFilter === 'trending' && q.likes < 10) return false;
    return true;
  });

  return (
    <div className="max-w-md mx-auto bg-[#F8FAF9] min-h-screen pb-24 shadow-2xl relative border-x border-[#E2ECE6] overflow-x-hidden font-sans">
      {/* Mobile Top Header matching Image 5 */}
      <header className="px-5 py-4 bg-white/95 backdrop-blur-xs sticky top-0 z-20 flex items-center justify-between border-b border-[#EAF0EC]">
        <MindSetuLogo size="sm" />
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
          alt="Student User"
          className="w-8 h-8 rounded-full object-cover border border-[#CDE5D8]"
        />
      </header>

      {/* Main Mobile Content */}
      <div className="p-4 space-y-6">
        {currentTab === 'ai-support' ? (
          /* Mobile Dedicated AI Support Chat Space */
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-[#0E4336] via-[#115343] to-[#0A3329] rounded-3xl p-5 text-white space-y-2.5 shadow-xs">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-bold text-[#98F0C6]">
                <Sparkles className="w-3 h-3" />
                <span>AI Support Sanctuary • 24/7 Anonymous</span>
              </div>
              <h2 className="text-xl font-bold font-heading">
                Talk to MindSetu AI
              </h2>
              <p className="text-xs text-[#C6EFE0]">
                A judgment-free space to process stress, practice grounding, and get gentle validation.
              </p>
            </div>

            {/* Quick Prompts */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {[
                'I feel exam panic',
                'Guide a 1-min breathing exercise',
                'Help reframe a negative thought',
                'I had a fight with my roommate',
              ].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMobileAi(prompt)}
                  className="px-3 py-1.5 bg-white border border-[#D5E6DC] text-[11px] font-medium text-[#0A3D2F] rounded-full whitespace-nowrap shadow-2xs hover:bg-[#E8F8F0]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Feed */}
            <div className="bg-white rounded-3xl p-4 border border-[#E2ECE5] min-h-[360px] max-h-[440px] overflow-y-auto space-y-3 shadow-2xs">
              {mobileAiMessages.map((msg, index) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isUser ? 'bg-[#0E4336] text-white' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {isUser ? 'U' : <Sparkles className="w-3 h-3" />}
                    </div>
                    <div
                      className={`p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${
                        isUser
                          ? 'bg-[#0E4336] text-white rounded-tr-xs'
                          : 'bg-[#F2FAF6] text-[#1E293B] rounded-tl-xs border border-[#CCE8DC]'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {mobileAiLoading && (
                <div className="flex items-center gap-2 text-xs text-[#64748B] italic">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-spin" />
                  <span>MindSetu AI is reflecting...</span>
                </div>
              )}
            </div>

            {/* Mobile AI Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMobileAi();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={mobileAiInput}
                onChange={(e) => setMobileAiInput(e.target.value)}
                placeholder="Type what's on your mind..."
                className="flex-1 px-4 py-3 bg-white text-xs text-[#0F2922] rounded-2xl border border-[#D5E6DC] focus:outline-none focus:border-emerald-500 shadow-2xs"
              />
              <button
                type="submit"
                disabled={!mobileAiInput.trim() || mobileAiLoading}
                className="p-3 bg-[#0E4336] disabled:opacity-40 text-white rounded-2xl font-bold transition-all shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : currentTab === 'explore' ? (
          /* Mobile Explore View */
          <div className="space-y-5">
            <div className="bg-gradient-to-r from-[#0E4336] to-[#16604E] rounded-3xl p-5 text-white space-y-3 shadow-xs">
              <div className="text-[10px] font-bold text-[#98F0C6] uppercase tracking-wider">
                COMMUNITY DISCUSSIONS
              </div>
              <h2 className="text-xl font-bold font-heading">
                Explore Questions
              </h2>
              <p className="text-xs text-[#C6EFE0]">
                Search anonymous questions, verified answers, and campus topics.
              </p>

              {/* Search input */}
              <div className="relative pt-1">
                <Search className="w-4 h-4 text-[#89A89C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={mobileSearch}
                  onChange={(e) => setMobileSearch(e.target.value)}
                  placeholder="Search questions & topics..."
                  className="w-full pl-9 pr-8 py-2.5 bg-white text-xs text-[#0F2922] font-medium rounded-xl focus:outline-none placeholder-[#718E84]"
                />
                {mobileSearch && (
                  <button
                    onClick={() => setMobileSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Status Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setMobileStatusFilter('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  mobileStatusFilter === 'all'
                    ? 'bg-[#0E4336] text-white'
                    : 'bg-white text-[#52796F] border border-[#E2ECE5]'
                }`}
              >
                All ({questions.length})
              </button>
              <button
                onClick={() => setMobileStatusFilter('verified')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                  mobileStatusFilter === 'verified'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                Verified ({questions.filter((q) => q.verifiedAnswer).length})
              </button>
              <button
                onClick={() => setMobileStatusFilter('trending')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  mobileStatusFilter === 'trending'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                Trending
              </button>
            </div>

            {/* Horizontal Topic Scroll */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {topics.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTag(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    selectedTag === t
                      ? 'bg-[#0E4336] text-white shadow-xs'
                      : 'bg-[#BFF0D7]/70 text-[#094738] border border-[#A7E7C6]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Mobile Question Feed */}
            <div className="space-y-3.5">
              {filteredQuestions.map((q) => (
                <article
                  key={q.id}
                  id={`mobile-q-card-${q.id}`}
                  className="bg-white rounded-3xl p-5 border border-[#E5EFE9] space-y-3.5 shadow-2xs"
                >
                  {/* Author Info */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#E5F6EE] flex items-center justify-center text-[#10B981] font-bold text-xs">
                      #
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1E293B]">
                        {q.author.name}
                      </div>
                      <div className="text-[10px] text-[#94A3B8]">
                        {q.timeAgo} {q.author.university ? `• ${q.author.university}` : ''}
                      </div>
                    </div>
                  </div>

                  {/* Title & Body */}
                  <div
                    onClick={() => onSelectQuestion(q)}
                    className="cursor-pointer space-y-1.5"
                  >
                    <h3 className="text-base font-bold text-[#0F2922] leading-snug">
                      {q.title}
                    </h3>
                    <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                      {q.content}
                    </p>
                  </div>

                  {/* Verified Answer Preview */}
                  {q.verifiedAnswer && (
                    <div className="p-3 rounded-xl bg-[#F2FAF6] border border-[#CCE8DC] space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Counselor Verified ({q.verifiedAnswer.counselorName})</span>
                      </div>
                      <p className="text-[11px] text-[#2A4E44] italic line-clamp-2">
                        "{q.verifiedAnswer.content}"
                      </p>
                    </div>
                  )}

                  {/* Tags & replies pill */}
                  <div className="flex items-center gap-2">
                    {q.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#E8F8F0] text-[#0A5C44]"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="text-[10px] font-medium text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-md flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" />
                      {q.repliesCount} replies
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-[#F1F6F3] flex items-center justify-between text-xs text-[#64748B]">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onToggleLike(q.id)}
                        className={`flex items-center gap-1 font-bold ${
                          q.isLiked ? 'text-rose-600' : 'hover:text-rose-600'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${q.isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                        />
                        <span>{q.likes}</span>
                      </button>
                      <button
                        onClick={() => onSelectQuestion(q)}
                        className="flex items-center gap-1"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{q.repliesCount}</span>
                      </button>
                      <button
                        onClick={() => onToggleSave(q.id)}
                        className={q.isSaved ? 'text-[#0E4336]' : ''}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${q.isSaved ? 'fill-[#0E4336]' : ''}`}
                        />
                      </button>
                    </div>

                    <button
                      onClick={() => onSelectQuestion(q)}
                      className="text-xs font-bold text-[#0E4336] flex items-center gap-1"
                    >
                      <span>Join discussion</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Mobile Home View */
          <>
            {/* Mobile Hero Card matching Image 5 */}
            <section className="bg-gradient-to-b from-[#E6F6ED] to-[#D8EFE3] rounded-3xl p-6 border border-[#CEE9DC] space-y-4 shadow-2xs">
              <h1 className="text-2xl font-extrabold text-[#0D3B2F] font-heading leading-tight">
                You don't have to figure it out alone.
              </h1>
              <p className="text-xs text-[#335C50] leading-relaxed">
                Ask anonymously, learn from others, talk to professionals, or start a conversation with AI Support.
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  id="mobile-ask-btn"
                  onClick={onOpenAskModal}
                  className="w-full py-3 bg-[#0E4336] hover:bg-[#093026] text-white text-xs font-bold rounded-full flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98]"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Ask Anonymously</span>
                </button>

                <button
                  id="mobile-ai-btn"
                  onClick={onOpenAIModal}
                  className="w-full py-3 bg-white/90 hover:bg-white text-[#0E4336] text-xs font-bold rounded-full border border-[#CCE8DC] flex items-center justify-center gap-2 shadow-2xs transition-all active:scale-[0.98]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Talk to AI Support</span>
                </button>
              </div>
            </section>

            {/* Section: WHAT ARE STUDENTS ASKING? */}
            <div className="space-y-3">
              <div className="text-[11px] font-bold text-[#64748B] tracking-wider uppercase">
                WHAT ARE STUDENTS ASKING?
              </div>

              {/* Horizontal Topic Scroll */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {topics.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTag(t)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      selectedTag === t
                        ? 'bg-[#0E4336] text-white shadow-xs'
                        : 'bg-[#BFF0D7]/70 text-[#094738] border border-[#A7E7C6]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Mobile Question Cards */}
              <div className="space-y-4">
                {filteredQuestions.map((q) => (
                  <article
                    key={q.id}
                    id={`mobile-q-card-${q.id}`}
                    className="bg-white rounded-3xl p-5 border border-[#E5EFE9] space-y-3.5 shadow-2xs"
                  >
                    {/* Author Info */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#E5F6EE] flex items-center justify-center text-[#10B981] font-bold text-xs">
                        #
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#1E293B]">
                          {q.author.name}
                        </div>
                        <div className="text-[10px] text-[#94A3B8]">
                          {q.timeAgo} {q.author.university ? `• ${q.author.university}` : ''}
                        </div>
                      </div>
                    </div>

                    {/* Title & Body */}
                    <div
                      onClick={() => onSelectQuestion(q)}
                      className="cursor-pointer space-y-1.5"
                    >
                      <h3 className="text-base font-bold text-[#0F2922] leading-snug">
                        {q.title}
                      </h3>
                      <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                        {q.content}
                      </p>
                    </div>

                    {/* Tags & replies pill */}
                    <div className="flex items-center gap-2">
                      {q.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#E8F8F0] text-[#0A5C44]"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="text-[10px] font-medium text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-md flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {q.repliesCount} replies
                      </span>
                    </div>

                    {/* Verified Counselor Answer Box */}
                    {q.verifiedAnswer && (
                      <div className="p-3.5 rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img
                              src={q.verifiedAnswer.counselorAvatar}
                              alt={q.verifiedAnswer.counselorName}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="text-xs font-bold text-[#0F2922]">
                              {q.verifiedAnswer.counselorName}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            Counselor
                          </span>
                        </div>
                        <p className="text-xs text-[#334155] italic leading-relaxed line-clamp-2">
                          "{q.verifiedAnswer.content}"
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="pt-2 border-t border-[#F1F6F3] flex items-center justify-between text-xs text-[#64748B]">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onToggleLike(q.id)}
                          className={`flex items-center gap-1 font-bold ${
                            q.isLiked ? 'text-rose-600' : 'hover:text-rose-600'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${q.isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                          />
                          <span>{q.likes}</span>
                        </button>
                        <button
                          onClick={() => onSelectQuestion(q)}
                          className="flex items-center gap-1"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>{q.repliesCount}</span>
                        </button>
                        <button
                          onClick={() => onToggleSave(q.id)}
                          className={q.isSaved ? 'text-[#0E4336]' : ''}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${q.isSaved ? 'fill-[#0E4336]' : ''}`}
                          />
                        </button>
                      </div>

                      <button
                        onClick={() => onSelectQuestion(q)}
                        className="text-xs font-bold text-[#0E4336] flex items-center gap-1"
                      >
                        <span>Join discussion</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Talk to a Professional Carousel (matching Image 5) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0E3D30] font-heading">
              Talk to a Professional
            </h2>
            <button
              onClick={onViewAllCounselors}
              className="text-xs font-semibold text-[#0E513F] hover:underline"
            >
              See all
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
            {counselors.map((counselor) => (
              <div
                key={counselor.id}
                onClick={() => onSelectCounselor(counselor)}
                className="w-64 shrink-0 bg-white rounded-3xl p-4 border border-[#E5ECE8] space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <img
                    src={counselor.avatar}
                    alt={counselor.name}
                    className="w-12 h-12 rounded-full object-cover border border-[#D5EADB]"
                  />
                  <div className="flex items-center gap-1 text-xs font-bold text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-[#F59E0B]" />
                    <span>{counselor.rating}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#1E293B]">
                    {counselor.name}
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    {counselor.title} • {counselor.experience}
                  </p>
                  <p className="text-[11px] text-[#475569] mt-1 line-clamp-2">
                    {counselor.specialty}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F1F6F3]">
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {counselor.consultsCount}+ consults
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCounselor(counselor);
                    }}
                    className="px-4 py-1.5 bg-[#0E4336] text-white text-xs font-bold rounded-full hover:bg-[#072B22] transition-colors"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How MindSetu Works (Light Green 4-Icon Grid from Image 5) */}
        <div className="bg-[#E5F6EE] rounded-3xl p-5 border border-[#CEEADC] space-y-4">
          <div className="text-center space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#CCEFE0] flex items-center justify-center mx-auto text-[#0E513F]">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#0E3D30] font-heading">
              How MindSetu Works
            </h3>
            <p className="text-xs text-[#4A7265]">
              A safe space designed specifically for the student experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="bg-white rounded-2xl p-3.5 text-center space-y-1.5 border border-[#D5EADB] shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-[#E8F8F0] flex items-center justify-center mx-auto text-[#0E513F]">
                <PenLine className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-[#1E293B]">Share</div>
            </div>

            <div className="bg-white rounded-2xl p-3.5 text-center space-y-1.5 border border-[#D5EADB] shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-[#E8F8F0] flex items-center justify-center mx-auto text-[#0E513F]">
                <HelpCircle className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-[#1E293B]">Understand</div>
            </div>

            <div className="bg-white rounded-2xl p-3.5 text-center space-y-1.5 border border-[#D5EADB] shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-[#E8F8F0] flex items-center justify-center mx-auto text-[#0E513F]">
                <Users className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-[#1E293B]">Connect</div>
            </div>

            <div className="bg-white rounded-2xl p-3.5 text-center space-y-1.5 border border-[#D5EADB] shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-[#E8F8F0] flex items-center justify-center mx-auto text-[#0E513F]">
                <HeartHandshake className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-[#1E293B]">Support</div>
            </div>
          </div>
        </div>

        {/* In Crisis Red Card from Image 5 */}
        <div className="bg-[#FFE5E8] rounded-3xl p-5 border border-[#FFCDD2] text-center space-y-3">
          <div className="w-8 h-8 rounded-full bg-[#FFCDD2] flex items-center justify-center mx-auto text-[#BE123C]">
            <span className="text-lg font-bold">*</span>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#9F1239] font-heading">
              In Crisis?
            </h3>
            <p className="text-xs text-[#BE123C] leading-relaxed">
              If you or someone you know is in immediate danger, please reach out.
            </p>
          </div>

          <button
            id="mobile-crisis-btn"
            onClick={onOpenCrisisModal}
            className="w-full py-2.5 bg-[#881337] hover:bg-[#680F2A] text-white text-xs font-bold rounded-full transition-all"
          >
            View Emergency Contacts
          </button>
        </div>
      </div>

      {/* Floating Action AI Support trigger in Mobile */}
      <button
        id="mobile-floating-ai"
        onClick={() => onSelectTab('ai-support')}
        className={`fixed bottom-20 right-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 border-white hover:scale-105 active:scale-95 transition-all z-30 ${
          currentTab === 'ai-support' ? 'bg-emerald-600 ring-4 ring-emerald-300/50' : 'bg-[#0E4336]'
        }`}
        title="AI Support Space"
      >
        <Sparkles className="w-5 h-5 text-[#98F0C6]" />
      </button>

      {/* Mobile Bottom Navigation Bar matching Image 5 */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-[#E5ECE8] px-4 py-2 flex items-center justify-around z-40">
        <button
          onClick={() => onSelectTab('home')}
          className={`p-2 rounded-xl flex flex-col items-center gap-1 ${
            currentTab === 'home' ? 'text-[#0E4336]' : 'text-[#64748B]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button
          onClick={() => onSelectTab('explore')}
          className={`p-2 rounded-xl flex flex-col items-center gap-1 ${
            currentTab === 'explore' ? 'text-[#0E4336]' : 'text-[#64748B]'
          }`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium">Explore</span>
        </button>

        {/* Highlighted Center Ask Anonymously FAB button */}
        <button
          id="mobile-center-ask-btn"
          onClick={onOpenAskModal}
          className="w-12 h-12 -mt-4 bg-[#0E4336] text-white rounded-2xl flex items-center justify-center shadow-md border-2 border-white hover:scale-105 active:scale-95 transition-all"
        >
          <MessageSquarePlus className="w-6 h-6 text-[#98F0C6]" />
        </button>

        <button
          onClick={() => onSelectTab('counselors')}
          className={`p-2 rounded-xl flex flex-col items-center gap-1 ${
            currentTab === 'counselors' ? 'text-[#0E4336]' : 'text-[#64748B]'
          }`}
        >
          <UserPlus className="w-5 h-5" />
          <span className="text-[10px] font-medium">Counselors</span>
        </button>

        <button
          onClick={() => onSelectTab('activity')}
          className={`p-2 rounded-xl flex flex-col items-center gap-1 ${
            currentTab === 'activity' ? 'text-[#0E4336]' : 'text-[#64748B]'
          }`}
        >
          <History className="w-5 h-5" />
          <span className="text-[10px] font-medium">Activity</span>
        </button>
      </nav>
    </div>
  );
};
