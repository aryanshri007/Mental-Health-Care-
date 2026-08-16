import React from 'react';
import { Bookmark, Clock, MessageSquare, Heart, Video, CheckCircle2 } from 'lucide-react';
import { Question } from '../types';

interface ActivityViewProps {
  type: 'activity' | 'saved';
  questions: Question[];
  onSelectQuestion: (q: Question) => void;
  onOpenAskModal: () => void;
}

export const ActivityView: React.FC<ActivityViewProps> = ({
  type,
  questions,
  onSelectQuestion,
  onOpenAskModal,
}) => {
  const savedQuestions = questions.filter((q) => q.isSaved);
  const myQuestions = questions.slice(0, 3); // simulated user questions

  const displayList = type === 'saved' ? savedQuestions : myQuestions;

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[#0F2922] font-heading">
          {type === 'saved' ? 'Saved Posts & Resources' : 'My Activity & Discussions'}
        </h1>
        <p className="text-xs text-[#52796F]">
          {type === 'saved'
            ? 'Articles, questions, and counselor answers you bookmarked for later.'
            : 'Track your anonymous questions, peer replies, and consultation history.'}
        </p>
      </div>

      {displayList.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E5ECE8] space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#E8F8F0] flex items-center justify-center text-[#0E4336] mx-auto">
            {type === 'saved' ? <Bookmark className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
          </div>
          <h3 className="text-base font-bold text-[#1E293B]">
            {type === 'saved' ? 'No saved items yet' : 'No questions posted yet'}
          </h3>
          <p className="text-xs text-[#64748B] max-w-sm mx-auto">
            {type === 'saved'
              ? 'Click the bookmark icon on any discussion post or counselor quote to save it here.'
              : 'Post an anonymous question to get support from peers and certified counselors.'}
          </p>
          {type === 'activity' && (
            <button
              onClick={onOpenAskModal}
              className="px-5 py-2.5 bg-[#0E4336] text-white text-xs font-bold rounded-xl"
            >
              Ask Anonymously Now
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {displayList.map((q) => (
            <div
              key={q.id}
              onClick={() => onSelectQuestion(q)}
              className="bg-white rounded-2xl p-5 border border-[#E5ECE8] hover:border-[#98F0C6] transition-all cursor-pointer space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#0E4336]">
                    {q.author.name} ({q.author.studentIdMasked || 'You'})
                  </span>
                  <span className="text-xs text-[#94A3B8]">• {q.timeAgo}</span>
                </div>
                <div className="flex gap-1.5">
                  {q.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#EDF4F0] text-[#3A6B5C]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="text-base font-bold text-[#0F2922]">{q.title}</h3>
              <p className="text-xs text-[#475569] line-clamp-2">{q.content}</p>

              <div className="flex items-center gap-4 text-xs text-[#64748B] pt-2 border-t border-[#F1F6F3]">
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500" /> {q.likes} helpful
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" /> {q.repliesCount} replies
                </span>
                {q.verifiedAnswer && (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Counselor Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
