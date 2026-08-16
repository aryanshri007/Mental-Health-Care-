import React, { useState } from 'react';
import { X, Lock, ShieldCheck, Tag, Building2, Send } from 'lucide-react';
import { Question } from '../types';

interface AskQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitQuestion: (newQuestion: Question) => void;
}

export const AskQuestionModal: React.FC<AskQuestionModalProps> = ({
  isOpen,
  onClose,
  onSubmitQuestion,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['ANXIETY']);
  const [university, setUniversity] = useState('University of Michigan');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableTags = [
    'ANXIETY',
    'ACADEMICS',
    'BURNOUT',
    'STRESS',
    'ROOMMATES',
    'RELATIONSHIPS',
    'HEALTH',
    'CAREER',
  ];

  if (!isOpen) return null;

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      if (selectedTags.length > 1) {
        setSelectedTags(selectedTags.filter((t) => t !== tag));
      }
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setIsSubmitting(true);

    const randomMaskedId = `#${Math.floor(1000 + Math.random() * 9000)}${String.fromCharCode(
      65 + Math.floor(Math.random() * 26)
    )}`;

    const newQ: Question = {
      id: `q-${Date.now()}`,
      author: {
        name: 'Anonymous Student',
        isAnonymous: true,
        university: university.trim() || undefined,
        studentIdMasked: randomMaskedId,
      },
      timeAgo: 'Just now',
      tags: selectedTags,
      title: title.trim(),
      content: content.trim(),
      likes: 1,
      isLiked: false,
      isSaved: false,
      repliesCount: 0,
      views: 1,
      replies: [],
      isPendingForCounselor: true,
    };

    setTimeout(() => {
      onSubmitQuestion(newQ);
      setIsSubmitting(false);
      setTitle('');
      setContent('');
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-[#D5EADB] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#F6FAF8] border-b border-[#E5ECE8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5F6EE] flex items-center justify-center text-[#0E4336] border border-[#CCEFE0]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0F2922] font-heading">
                Ask Anonymously
              </h3>
              <p className="text-xs text-[#52796F]">
                Your personal identity is 100% masked and private.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EAF2ED] text-[#64748B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Anonymity Banner */}
        <div className="bg-[#EBF7F1] px-6 py-3 border-b border-[#D5ECE1] flex items-center gap-2.5 text-xs text-[#0E513F]">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Verified counselors & empathetic peers will see only your masked ID and chosen tags.
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#1E293B] uppercase tracking-wider">
              Question Title *
            </label>
            <input
              type="text"
              id="ask-title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Feeling completely overwhelmed by midterms and imposter syndrome"
              required
              className="w-full px-4 py-3 bg-[#F8FAF9] text-sm text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 focus:outline-none placeholder-[#94A3B8]"
            />
          </div>

          {/* Description Content */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#1E293B] uppercase tracking-wider">
              Share your thoughts or situation *
            </label>
            <textarea
              id="ask-content-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              placeholder="Describe what you're feeling, what triggered it, or what kind of advice would help you most..."
              required
              className="w-full px-4 py-3 bg-[#F8FAF9] text-sm text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 focus:outline-none placeholder-[#94A3B8]"
            />
          </div>

          {/* Topics Tag Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#1E293B] uppercase tracking-wider flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#52796F]" />
              Select Topics (Pick at least 1)
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                      isSelected
                        ? 'bg-[#0E4336] text-white shadow-xs'
                        : 'bg-[#F1F6F3] text-[#4A6B60] hover:bg-[#E5EEE8]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional University */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#1E293B] uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#52796F]" />
              University / Campus (Optional)
            </label>
            <input
              type="text"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              placeholder="e.g. NYU, Michigan, UC Berkeley (or leave blank)"
              className="w-full px-4 py-2.5 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:border-[#10B981] focus:outline-none placeholder-[#94A3B8]"
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EDF2EF]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-bold text-[#64748B] hover:text-[#1E293B]"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="submit-anonymous-question-btn"
              disabled={isSubmitting || !title.trim() || !content.trim()}
              className="px-6 py-2.5 bg-[#0E4336] hover:bg-[#093026] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Posting anonymously...' : 'Post Anonymously'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
