import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StudentHomeView } from './components/StudentHomeView';
import { CounselorDashboardView } from './components/CounselorDashboardView';
import { MobileView } from './components/MobileView';
import { AISupportModal } from './components/AISupportModal';
import { AskQuestionModal } from './components/AskQuestionModal';
import { QuestionDetailModal } from './components/QuestionDetailModal';
import { ConsultationRoomModal } from './components/ConsultationRoomModal';
import { CrisisModal } from './components/CrisisModal';
import { FindCounselorView } from './components/FindCounselorView';
import { ResourcesView } from './components/ResourcesView';
import { ActivityView } from './components/ActivityView';
import { ExploreQuestionsView } from './components/ExploreQuestionsView';
import { AISupportChatView } from './components/AISupportChatView';
import { ScheduleModal } from './components/ScheduleModal';
import { NewResourceModal } from './components/NewResourceModal';

import {
  INITIAL_QUESTIONS,
  COUNSELORS,
  UPCOMING_CONSULTATIONS,
} from './data/mockData';
import {
  Question,
  Counselor,
  Consultation,
  UserRole,
  Reply,
  VerifiedAnswer,
  Resource,
} from './types';

export function App() {
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isMobilePreview, setIsMobilePreview] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');

  // Core Data States
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [counselors, setCounselors] = useState<Counselor[]>(COUNSELORS);
  const [consultations, setConsultations] =
    useState<Consultation[]>(UPCOMING_CONSULTATIONS);

  // Modals
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [activeConsultation, setActiveConsultation] =
    useState<Consultation | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isNewResourceModalOpen, setIsNewResourceModalOpen] = useState(false);

  // Handlers
  const handleToggleLike = (questionId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          const isLiked = !q.isLiked;
          return {
            ...q,
            isLiked,
            likes: isLiked ? q.likes + 1 : q.likes - 1,
          };
        }
        return q;
      })
    );

    if (selectedQuestion && selectedQuestion.id === questionId) {
      setSelectedQuestion((prev) => {
        if (!prev) return null;
        const isLiked = !prev.isLiked;
        return {
          ...prev,
          isLiked,
          likes: isLiked ? prev.likes + 1 : prev.likes - 1,
        };
      });
    }
  };

  const handleToggleSave = (questionId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          return { ...q, isSaved: !q.isSaved };
        }
        return q;
      })
    );

    if (selectedQuestion && selectedQuestion.id === questionId) {
      setSelectedQuestion((prev) =>
        prev ? { ...prev, isSaved: !prev.isSaved } : null
      );
    }
  };

  const handleAddQuestion = (newQuestion: Question) => {
    setQuestions((prev) => [newQuestion, ...prev]);
  };

  const handleAddReply = (questionId: string, reply: Reply) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          const replies = q.replies ? [...q.replies, reply] : [reply];
          return {
            ...q,
            replies,
            repliesCount: q.repliesCount + 1,
          };
        }
        return q;
      })
    );

    if (selectedQuestion && selectedQuestion.id === questionId) {
      setSelectedQuestion((prev) => {
        if (!prev) return null;
        const replies = prev.replies ? [...prev.replies, reply] : [reply];
        return {
          ...prev,
          replies,
          repliesCount: prev.repliesCount + 1,
        };
      });
    }
  };

  const handleAddVerifiedAnswer = (
    questionId: string,
    verifiedAnswer: VerifiedAnswer
  ) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            verifiedAnswer,
            isPendingForCounselor: false,
          };
        }
        return q;
      })
    );

    if (selectedQuestion && selectedQuestion.id === questionId) {
      setSelectedQuestion((prev) =>
        prev
          ? {
              ...prev,
              verifiedAnswer,
              isPendingForCounselor: false,
            }
          : null
      );
    }
  };

  // Search filtered questions
  const searchedQuestions = questions.filter((q) => {
    if (!searchQuery.trim()) return true;
    const qLower = searchQuery.toLowerCase();
    return (
      q.title.toLowerCase().includes(qLower) ||
      q.content.toLowerCase().includes(qLower) ||
      q.tags.some((t) => t.toLowerCase().includes(qLower)) ||
      (q.author.university &&
        q.author.university.toLowerCase().includes(qLower))
    );
  });

  const pendingQuestions = questions.filter(
    (q) => q.isPendingForCounselor || !q.verifiedAnswer
  );

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#1E293B] flex">
      {/* Mobile Simulator View wrapper */}
      {isMobilePreview ? (
        <div className="w-full min-h-screen bg-[#1E293B] py-6 px-4 flex flex-col items-center justify-start overflow-y-auto">
          {/* Top Bar Switcher back to desktop */}
          <div className="w-full max-w-md mb-4 flex items-center justify-between text-white text-xs">
            <span className="font-semibold text-emerald-400">
              Mobile Preview Mode (Image 5 Design)
            </span>
            <button
              onClick={() => setIsMobilePreview(false)}
              className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full font-bold transition-all"
            >
              Switch to Desktop
            </button>
          </div>

          <div className="w-full max-w-md rounded-[40px] overflow-hidden border-8 border-[#334155] shadow-2xl bg-white">
            <MobileView
              questions={searchedQuestions}
              counselors={counselors}
              onOpenAskModal={() => setIsAskModalOpen(true)}
              onOpenAIModal={() => setIsAIModalOpen(true)}
              onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
              onSelectQuestion={(q) => setSelectedQuestion(q)}
              onToggleLike={handleToggleLike}
              onToggleSave={handleToggleSave}
              onSelectCounselor={() => setCurrentTab('counselors')}
              onViewAllCounselors={() => setCurrentTab('counselors')}
              currentTab={currentTab}
              onSelectTab={setCurrentTab}
            />
          </div>
        </div>
      ) : (
        /* Full Desktop Application (Image 1 Counselor Dashboard & Image 3 Student Safe Space) */
        <div className="flex-1 flex min-h-screen">
          {/* Left Navigation Sidebar */}
          <Sidebar
            currentTab={currentTab}
            onSelectTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            userRole={userRole}
            onToggleRole={() => {
              const newRole = userRole === 'student' ? 'counselor' : 'student';
              setUserRole(newRole);
              setCurrentTab('home');
            }}
            onOpenAskModal={() => setIsAskModalOpen(true)}
            onOpenAIModal={() => setIsAIModalOpen(true)}
          />

          {/* Main Stage */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Navigation & Controls Header */}
            <Header
              userRole={userRole}
              onToggleRole={() =>
                setUserRole((r) => (r === 'student' ? 'counselor' : 'student'))
              }
              isMobilePreview={isMobilePreview}
              onToggleMobilePreview={() => setIsMobilePreview(!isMobilePreview)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
              onOpenAIModal={() => setIsAIModalOpen(true)}
            />

            {/* Page View Renderer */}
            <main className="flex-1 px-6 lg:px-12 py-8 max-w-7xl w-full mx-auto">
              {userRole === 'counselor' ? (
                /* Image 1: Counselor Dashboard View */
                <CounselorDashboardView
                  consultations={consultations}
                  pendingQuestions={pendingQuestions.slice(0, 4)}
                  onStartConsultation={(cons) => setActiveConsultation(cons)}
                  onRespondToQuestion={(q) => setSelectedQuestion(q)}
                  onOpenNewResourceModal={() => setIsNewResourceModalOpen(true)}
                  onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
                />
              ) : currentTab === 'explore' ? (
                /* Dedicated Explore Questions & Discussions */
                <ExploreQuestionsView
                  questions={questions}
                  onOpenAskModal={() => setIsAskModalOpen(true)}
                  onOpenAIModal={() => setIsAIModalOpen(true)}
                  onSelectQuestion={(q) => setSelectedQuestion(q)}
                  onToggleLike={handleToggleLike}
                  onToggleSave={handleToggleSave}
                />
              ) : currentTab === 'ai-support' ? (
                /* Dedicated AI Support Chatbot Sanctuary Space */
                <AISupportChatView
                  counselors={counselors}
                  onSelectCounselor={(c) => {
                    setCurrentTab('counselors');
                  }}
                  onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
                  onNavigateTab={(tab) => setCurrentTab(tab)}
                />
              ) : currentTab === 'counselors' ? (
                /* Find a Counselor Directory */
                <FindCounselorView
                  counselors={counselors}
                  onSelectCounselor={() => {}}
                />
              ) : currentTab === 'resources' ? (
                /* Evidence-Based Coping Articles */
                <ResourcesView />
              ) : currentTab === 'activity' || currentTab === 'saved' ? (
                /* User Activity & Saved Posts */
                <ActivityView
                  type={currentTab as 'activity' | 'saved'}
                  questions={questions}
                  onSelectQuestion={(q) => setSelectedQuestion(q)}
                  onOpenAskModal={() => setIsAskModalOpen(true)}
                />
              ) : (
                /* Image 3: Student Safe Space Feed */
                <StudentHomeView
                  questions={searchedQuestions}
                  counselors={counselors}
                  onOpenAskModal={() => setIsAskModalOpen(true)}
                  onOpenAIModal={() => setIsAIModalOpen(true)}
                  onSelectQuestion={(q) => setSelectedQuestion(q)}
                  onToggleLike={handleToggleLike}
                  onToggleSave={handleToggleSave}
                  onSelectCounselor={() => setCurrentTab('counselors')}
                  onViewAllCounselors={() => setCurrentTab('counselors')}
                  selectedTag={selectedTag}
                  onSelectTag={setSelectedTag}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Global Modals */}
      <AISupportModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onOpenCrisis={() => {
          setIsAIModalOpen(false);
          setIsCrisisModalOpen(true);
        }}
      />

      <AskQuestionModal
        isOpen={isAskModalOpen}
        onClose={() => setIsAskModalOpen(false)}
        onSubmitQuestion={handleAddQuestion}
      />

      <QuestionDetailModal
        question={selectedQuestion}
        isOpen={!!selectedQuestion}
        onClose={() => setSelectedQuestion(null)}
        userRole={userRole}
        onToggleLike={handleToggleLike}
        onToggleSave={handleToggleSave}
        onAddReply={handleAddReply}
        onAddVerifiedAnswer={handleAddVerifiedAnswer}
      />

      <ConsultationRoomModal
        consultation={activeConsultation}
        isOpen={!!activeConsultation}
        onClose={() => setActiveConsultation(null)}
      />

      <CrisisModal
        isOpen={isCrisisModalOpen}
        onClose={() => setIsCrisisModalOpen(false)}
      />

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
      />

      <NewResourceModal
        isOpen={isNewResourceModalOpen}
        onClose={() => setIsNewResourceModalOpen(false)}
        onAddResource={() => {}}
      />
    </div>
  );
}

export default App;
