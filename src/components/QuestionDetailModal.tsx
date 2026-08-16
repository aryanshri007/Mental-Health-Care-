import React, { useState } from 'react';
import {
  X,
  Heart,
  MessageCircle,
  Bookmark,
  CheckCircle2,
  Send,
  ShieldCheck,
  Award,
  Sparkles,
} from 'lucide-react';
import { Question, UserRole, Reply, VerifiedAnswer } from '../types';

interface QuestionDetailModalProps {
  question: Question | null;
  isOpen: boolean;
  onClose: () => void;
  userRole: UserRole;
  onToggleLike: (questionId: string) => void;
  onToggleSave: (questionId: string) => void;
  onAddReply: (questionId: string, reply: Reply) => void;
  onAddVerifiedAnswer: (questionId: string, verifiedAnswer: VerifiedAnswer) => void;
}

export const QuestionDetailModal: React.FC<QuestionDetailModalProps> = ({
  question,
  isOpen,
  onClose,
  userRole,
  onToggleLike,
  onToggleSave,
  onAddReply,
  onAddVerifiedAnswer,
}) => {
  const [replyText, setReplyText] = useState('');
  const [counselorAnswerText, setCounselorAnswerText] = useState('');
  const [isCounselorFormOpen, setIsCounselorFormOpen] = useState(false);

  if (!isOpen || !question) return null;

  const handleSendPeerReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newReply: Reply = {
      id: `r-${Date.now()}`,
      authorName: userRole === 'counselor' ? 'Dr. Alex Rivera' : 'Anonymous Student',
      authorRole: userRole === 'counselor' ? 'counselor' : 'peer',
      isAnonymous: userRole === 'student',
      timeAgo: 'Just now',
      content: replyText.trim(),
      likes: 0,
    };

    onAddReply(question.id, newReply);
    setReplyText('');
  };

  const handleSendVerifiedAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!counselorAnswerText.trim()) return;

    const newVerified: VerifiedAnswer = {
      counselorName: 'Dr. Alex Rivera',
      counselorTitle: 'Licensed Psychologist • Verified Counselor',
      counselorAvatar:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      isVerified: true,
      content: counselorAnswerText.trim(),
      timeAgo: 'Just now',
    };

    onAddVerifiedAnswer(question.id, newVerified);
    setCounselorAnswerText('');
    setIsCounselorFormOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl border border-[#D5EADB] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#F8FAF9] border-b border-[#E5ECE8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#0E513F] bg-[#E5F6EE] px-3 py-1 rounded-full border border-[#CCEFE0]">
              Discussion Thread
            </span>
            <span className="text-xs text-[#94A3B8]">• {question.views} views</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EAF2ED] text-[#64748B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Main Question Card */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#E5F6EE] flex items-center justify-center text-[#10B981] font-bold text-sm border border-[#CCEFE0]">
                  #
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#1E293B]">
                      {question.author.name}
                    </span>
                    {question.author.university && (
                      <span className="text-xs text-[#64748B]">
                        • {question.author.university}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#94A3B8]">{question.timeAgo}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {question.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-[#EDF4F0] text-[#3A6B5C] uppercase tracking-wider"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <h1 className="text-2xl font-bold text-[#0F2922] font-heading leading-snug">
              {question.title}
            </h1>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed whitespace-pre-line">
              {question.content}
            </p>

            {/* Post actions */}
            <div className="flex items-center justify-between pt-3 border-t border-[#F1F6F3]">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => onToggleLike(question.id)}
                  className={`flex items-center gap-1.5 text-xs font-semibold ${
                    question.isLiked ? 'text-rose-600' : 'text-[#64748B] hover:text-[#0E4336]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      question.isLiked ? 'fill-rose-500 text-rose-500' : ''
                    }`}
                  />
                  <span>{question.likes} helpful</span>
                </button>

                <div className="flex items-center gap-1 text-xs text-[#64748B]">
                  <MessageCircle className="w-4 h-4" />
                  <span>{question.repliesCount} replies</span>
                </div>
              </div>

              <button
                onClick={() => onToggleSave(question.id)}
                className={`p-2 rounded-xl border ${
                  question.isSaved
                    ? 'bg-[#E8F8F0] border-emerald-300 text-[#0E513F]'
                    : 'border-[#E2ECE5] text-[#64748B] hover:bg-[#F8FAF9]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${question.isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Counselor Verified Guidance Box */}
          {question.verifiedAnswer ? (
            <div className="p-5 rounded-2xl bg-[#F0FAF4] border-2 border-[#10B981] space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={question.verifiedAnswer.counselorAvatar}
                    alt={question.verifiedAnswer.counselorName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-400"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#0E4336]">
                        {question.verifiedAnswer.counselorName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-[#C8F2DD] px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Verified Clinical Guidance
                      </span>
                    </div>
                    <span className="text-xs text-[#52796F]">
                      {question.verifiedAnswer.counselorTitle} • {question.verifiedAnswer.timeAgo}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#1E293B] leading-relaxed italic pl-2 border-l-2 border-emerald-300">
                "{question.verifiedAnswer.content}"
              </p>
            </div>
          ) : userRole === 'counselor' ? (
            /* Counselor Action to Provide Verified Response */
            <div className="p-5 rounded-2xl bg-[#F4FAF6] border border-[#CCE8DC] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0E4336]">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Provide Official Counselor Guidance</span>
                </div>
                {!isCounselorFormOpen && (
                  <button
                    onClick={() => setIsCounselorFormOpen(true)}
                    className="px-3.5 py-1.5 bg-[#0E4336] text-white text-xs font-bold rounded-lg hover:bg-[#073025] transition-colors"
                  >
                    Write Verified Answer
                  </button>
                )}
              </div>

              {isCounselorFormOpen && (
                <form onSubmit={handleSendVerifiedAnswer} className="space-y-3 pt-2">
                  <textarea
                    rows={4}
                    value={counselorAnswerText}
                    onChange={(e) => setCounselorAnswerText(e.target.value)}
                    placeholder="Write a clinical, empathetic response with coping advice, grounding techniques, or campus clinic recommendations..."
                    className="w-full p-3 text-sm bg-white rounded-xl border border-[#CCE8DC] focus:border-[#10B981] focus:outline-none"
                    required
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsCounselorFormOpen(false)}
                      className="px-3 py-1.5 text-xs text-[#64748B]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-[#0E4336] text-white text-xs font-bold rounded-lg hover:bg-[#073025]"
                    >
                      Publish Verified Answer
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : null}

          {/* Peer Replies Section */}
          <div className="space-y-4 pt-2">
            <h3 className="text-base font-bold text-[#0F2922] font-heading">
              Community Responses ({question.replies?.length || 0})
            </h3>

            {question.replies && question.replies.length > 0 ? (
              <div className="space-y-3">
                {question.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="bg-[#F8FAF9] rounded-2xl p-4 border border-[#E5ECE8] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#1E293B]">
                        {reply.authorName}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">{reply.timeAgo}</span>
                    </div>
                    <p className="text-xs text-[#334155] leading-relaxed">{reply.content}</p>
                    <div className="text-[11px] text-[#64748B] flex items-center gap-1 pt-1">
                      <Heart className="w-3 h-3" />
                      <span>{reply.likes} helpful</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 bg-[#F8FAF9] rounded-2xl border border-dashed border-[#D5EADB] text-xs text-[#64748B]">
                No replies yet. Be the first to share compassionate peer advice.
              </div>
            )}
          </div>
        </div>

        {/* Footer: Peer Reply Composer */}
        <div className="p-4 bg-white border-t border-[#E5ECE8]">
          <form onSubmit={handleSendPeerReply} className="flex items-center gap-2">
            <input
              type="text"
              id="reply-input"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Share supportive advice or your experience anonymously..."
              className="flex-1 px-4 py-2.5 bg-[#F6FAF8] text-sm text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:border-[#10B981] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!replyText.trim()}
              className="px-4 py-2.5 bg-[#0E4336] hover:bg-[#093026] text-white text-xs font-bold rounded-xl shadow-xs transition-all disabled:opacity-40 flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Reply</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
