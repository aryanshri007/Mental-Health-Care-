import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  MessageSquare,
  Clock,
  Video,
  Star,
  MoreHorizontal,
  ArrowRight,
  TrendingUp,
  ChevronDown,
  Eye,
  CheckCircle2,
  Play,
  FileText,
} from 'lucide-react';
import { Consultation, Question } from '../types';

interface CounselorDashboardViewProps {
  consultations: Consultation[];
  pendingQuestions: Question[];
  onStartConsultation: (consultation: Consultation) => void;
  onRespondToQuestion: (question: Question) => void;
  onOpenNewResourceModal: () => void;
  onOpenScheduleModal: () => void;
}

export const CounselorDashboardView: React.FC<CounselorDashboardViewProps> = ({
  consultations,
  pendingQuestions,
  onStartConsultation,
  onRespondToQuestion,
  onOpenNewResourceModal,
  onOpenScheduleModal,
}) => {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  return (
    <div className="space-y-8 pb-12">
      {/* Header matching Image 1 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#0E513F] tracking-widest uppercase">
            DASHBOARD
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2922] font-heading">
            Welcome back, Dr. Rivera.
          </h1>
          <p className="text-sm text-[#52796F]">
            Here is an overview of your activity and pending student consultations for today.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            id="manage-schedule-btn"
            onClick={onOpenScheduleModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F8FAF9] text-[#1E293B] text-xs font-bold rounded-xl border border-[#DCE6E0] shadow-2xs transition-all"
          >
            <Calendar className="w-4 h-4 text-[#52796F]" />
            <span>Manage Schedule</span>
          </button>

          <button
            id="new-resource-btn"
            onClick={onOpenNewResourceModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0E4336] hover:bg-[#083127] text-white text-xs font-bold rounded-xl shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Resource</span>
          </button>
        </div>
      </div>

      {/* 4 Stat Cards matching Image 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Stat 1: New Questions */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5ECE8] shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F8F0] flex items-center justify-center text-[#10B981]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0E513F] bg-[#D4F4E4] px-2.5 py-0.5 rounded-full">
              +12% this week
            </span>
          </div>
          <div>
            <div className="text-xs font-medium text-[#64748B]">New Questions</div>
            <div className="text-3xl font-extrabold text-[#0F2922] font-heading mt-1">24</div>
          </div>
        </div>

        {/* Stat 2: Awaiting Response */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5ECE8] shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#FEE2E2] flex items-center justify-center text-[#EF4444]">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-[#64748B]">Awaiting Response</div>
            <div className="text-3xl font-extrabold text-[#0F2922] font-heading mt-1">7</div>
          </div>
        </div>

        {/* Stat 3: Today's Appointments (Dark Green Accent Card from Image 1) */}
        <div className="bg-[#145041] rounded-3xl p-6 text-white shadow-xs space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#A2F1C6]">
              <Video className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center text-[#A2F1C6]/60">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-[#A8D8C9]">Today's Appointments</div>
            <div className="text-3xl font-extrabold text-white font-heading mt-1">5</div>
          </div>
        </div>

        {/* Stat 4: Average Rating */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5ECE8] shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF3C7] flex items-center justify-center text-[#F59E0B]">
              <Star className="w-5 h-5 fill-[#F59E0B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0E513F] bg-[#E8F8F0] px-2.5 py-0.5 rounded-full">
              Top 10%
            </span>
          </div>
          <div>
            <div className="text-xs font-medium text-[#64748B]">Average Rating</div>
            <div className="text-3xl font-extrabold text-[#0F2922] font-heading mt-1">
              4.9 <span className="text-sm font-normal text-[#94A3B8]">/ 5.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Row: Upcoming Consultations (Left) & Pending Questions (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Table: Upcoming Consultations (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#0F2922] font-heading">
              Upcoming Consultations
            </h2>
            <button
              onClick={onOpenScheduleModal}
              className="text-xs font-bold text-[#0E513F] hover:underline flex items-center gap-1"
            >
              <span>View Full Calendar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-[#E5ECE8] shadow-2xs overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 px-6 py-3.5 bg-[#F9FBF9] border-b border-[#EBF2ED] text-[11px] font-bold text-[#64748B] tracking-wider uppercase">
              <div className="col-span-3">TIME</div>
              <div className="col-span-4">STUDENT</div>
              <div className="col-span-3">TYPE</div>
              <div className="col-span-2 text-right">ACTION</div>
            </div>

            {/* Table Body Rows */}
            <div className="divide-y divide-[#F1F6F3]">
              {consultations.map((cons) => (
                <div
                  key={cons.id}
                  id={`consultation-row-${cons.id}`}
                  className="grid grid-cols-12 items-center px-6 py-4 hover:bg-[#F8FAF9] transition-colors"
                >
                  {/* Time Column */}
                  <div className="col-span-3">
                    <div className="text-sm font-bold text-[#0F2922]">{cons.time}</div>
                    <div className="text-xs text-[#94A3B8]">{cons.duration}</div>
                  </div>

                  {/* Student Column */}
                  <div className="col-span-4 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#E5F6EE] flex items-center justify-center text-xs font-bold text-[#0E513F] shrink-0">
                      {cons.isAnonymous ? '#' : cons.studentName.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#1E293B] truncate">
                        {cons.studentName}
                      </div>
                      <div className="text-[11px] text-[#64748B] truncate">
                        {cons.studentDetails}
                      </div>
                    </div>
                  </div>

                  {/* Type Column */}
                  <div className="col-span-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        cons.type === 'video'
                          ? 'bg-[#E5F6EE] text-[#0A5C44]'
                          : 'bg-[#EFF6FF] text-[#1E40AF]'
                      }`}
                    >
                      {cons.type === 'video' ? (
                        <Video className="w-3 h-3" />
                      ) : (
                        <MessageSquare className="w-3 h-3" />
                      )}
                      <span>{cons.type === 'video' ? 'Video Call' : 'Text Chat'}</span>
                    </span>
                  </div>

                  {/* Action Column */}
                  <div className="col-span-2 text-right relative">
                    <button
                      id={`cons-action-btn-${cons.id}`}
                      onClick={() => onStartConsultation(cons)}
                      className="w-8 h-8 rounded-full hover:bg-[#F0F5F2] inline-flex items-center justify-center text-[#64748B] hover:text-[#0E513F] transition-colors"
                      title="Start Session"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Pending Questions (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-[#0F2922] font-heading">
                Pending Questions
              </h2>
              <span className="w-5 h-5 rounded-full bg-[#FEE2E2] text-[#EF4444] text-xs font-bold flex items-center justify-center">
                {pendingQuestions.length}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {pendingQuestions.map((q) => (
              <div
                key={q.id}
                id={`pending-question-${q.id}`}
                className="bg-white rounded-3xl p-5 border border-[#E5ECE8] shadow-2xs hover:border-[#BEE5D4] transition-all space-y-3"
              >
                {/* Header tags & time */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {q.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EDF4F0] text-[#3A6B5C] uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-[#94A3B8]">{q.timeAgo}</span>
                </div>

                {/* Question title & excerpt */}
                <div>
                  <h3 className="text-sm font-bold text-[#0F2922] hover:text-[#0E513F] transition-colors">
                    {q.title}
                  </h3>
                  <p className="text-xs text-[#64748B] line-clamp-2 mt-1">
                    {q.content}
                  </p>
                </div>

                {/* Footer action */}
                <div className="flex items-center justify-between pt-2 border-t border-[#F5F8F6] text-xs">
                  <span className="text-[#94A3B8] flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {q.views} views
                  </span>

                  <button
                    id={`respond-btn-${q.id}`}
                    onClick={() => onRespondToQuestion(q)}
                    className="font-bold text-[#0E513F] hover:text-[#062D22] inline-flex items-center gap-1 group"
                  >
                    <span>Respond</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View all pending questions button */}
          <button
            onClick={() => {}}
            className="w-full py-2.5 bg-[#F1F6F3] hover:bg-[#E5EEE8] text-[#0E513F] text-xs font-bold rounded-2xl transition-colors flex items-center justify-center gap-1.5"
          >
            <span>View all {pendingQuestions.length} pending questions</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
