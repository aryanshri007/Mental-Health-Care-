import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  Calendar,
  Clock,
  Video,
  MessageSquare,
  CheckCircle2,
  Filter,
  Search,
  ArrowRight,
  HeartHandshake,
} from 'lucide-react';
import { Counselor } from '../types';

interface FindCounselorViewProps {
  counselors: Counselor[];
  onSelectCounselor: (counselor: Counselor) => void;
}

export const FindCounselorView: React.FC<FindCounselorViewProps> = ({
  counselors,
  onSelectCounselor,
}) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [search, setSearch] = useState('');
  const [bookingCounselor, setBookingCounselor] = useState<Counselor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [sessionType, setSessionType] = useState<'video' | 'chat'>('video');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const specialties = [
    'All',
    'Stress & Burnout',
    'Academic Overwhelm',
    'Anxiety & Panic',
    'Roommate & Relationships',
  ];

  const filteredCounselors = counselors.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.specialty.toLowerCase().includes(search.toLowerCase()) ||
      c.bio.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  const handleConfirmBooking = () => {
    if (!selectedSlot) return;
    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
      setBookingCounselor(null);
      setSelectedSlot('');
    }, 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#145344] to-[#1D7461] rounded-3xl p-8 text-white space-y-3 shadow-xs">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold text-[#98F0C6]">
          <ShieldCheck className="w-3.5 h-3.5" />
          Verified Campus Mental Health Network
        </div>
        <h1 className="text-3xl font-extrabold font-heading">
          Connect with Verified Counselors
        </h1>
        <p className="text-sm text-[#BDE7D9] max-w-2xl leading-relaxed">
          Book 1-on-1 confidential video or text sessions covered by your Student Wellness plan. All therapists are licensed and specialized in higher education mental health.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, issue, or therapy type..."
            className="w-full pl-10 pr-4 py-2.5 bg-white text-xs text-[#1E293B] rounded-2xl border border-[#DCE8E1] focus:border-[#10B981] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none">
          {specialties.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSpecialty(s)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedSpecialty === s
                  ? 'bg-[#0E4336] text-white shadow-xs'
                  : 'bg-white text-[#4A6B60] border border-[#E2ECE6] hover:bg-[#F0F6F2]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Counselors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCounselors.map((counselor) => (
          <div
            key={counselor.id}
            className="bg-white rounded-3xl p-6 border border-[#E5ECE8] shadow-2xs hover:border-[#A2F1C6] transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Profile Top */}
              <div className="flex items-start gap-4">
                <img
                  src={counselor.avatar}
                  alt={counselor.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D5EADB] shrink-0"
                />
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[#0F2922] truncate">
                      {counselor.name}
                    </h3>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  </div>
                  <p className="text-xs font-semibold text-[#0E513F]">
                    {counselor.title} • {counselor.experience}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <div className="flex items-center gap-1 font-bold text-[#D97706]">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B]" />
                      <span>{counselor.rating}</span>
                    </div>
                    <span>• {counselor.reviewsCount} reviews</span>
                    <span>• {counselor.consultsCount}+ consults</span>
                  </div>
                </div>
              </div>

              {/* Bio & Specialty */}
              <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                {counselor.bio}
              </p>

              <div className="p-2.5 rounded-xl bg-[#F4FAF6] border border-[#DCEEE4] text-xs text-[#0E513F] font-medium">
                {counselor.specialty}
              </div>
            </div>

            {/* Actions & Available Slots */}
            <div className="pt-3 border-t border-[#F1F6F3] flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-full">
                {counselor.price}
              </span>

              <button
                onClick={() => {
                  setBookingCounselor(counselor);
                  setSelectedSlot(counselor.availableSlots[0] || '');
                }}
                className="px-5 py-2.5 bg-[#0E4336] hover:bg-[#073025] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Booking Modal */}
      {bookingCounselor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-[#D5EADB] overflow-hidden">
            <div className="p-6 bg-[#F8FAF9] border-b border-[#E5ECE8] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={bookingCounselor.avatar}
                  alt={bookingCounselor.name}
                  className="w-10 h-10 rounded-xl object-cover border border-[#CCEFE0]"
                />
                <div>
                  <h3 className="text-base font-bold text-[#0F2922]">
                    Schedule with {bookingCounselor.name}
                  </h3>
                  <p className="text-xs text-[#52796F]">{bookingCounselor.title}</p>
                </div>
              </div>
              <button
                onClick={() => setBookingCounselor(null)}
                className="text-xs text-gray-400 hover:text-gray-600 font-bold"
              >
                Close
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#0E4336]">Consultation Confirmed!</h4>
                <p className="text-xs text-[#52796F]">
                  You have successfully booked {selectedSlot} ({sessionType === 'video' ? 'Video Call' : 'Text Chat'}). A reminder has been added to your Activity.
                </p>
              </div>
            ) : (
              <div className="p-6 space-y-5">
                {/* Session Type */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider">
                    Select Consultation Format
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSessionType('video')}
                      className={`p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                        sessionType === 'video'
                          ? 'bg-[#E5F6EE] border-[#10B981] text-[#0E4336]'
                          : 'border-[#E2ECE5] text-[#64748B]'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      <span>Video Call (45m)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSessionType('chat')}
                      className={`p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                        sessionType === 'chat'
                          ? 'bg-[#E5F6EE] border-[#10B981] text-[#0E4336]'
                          : 'border-[#E2ECE5] text-[#64748B]'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Text Chat (30m)</span>
                    </button>
                  </div>
                </div>

                {/* Available Slots */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider">
                    Available Time Slots
                  </label>
                  <div className="space-y-2">
                    {bookingCounselor.availableSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`w-full p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                          selectedSlot === slot
                            ? 'bg-[#0E4336] text-white border-[#0E4336]'
                            : 'bg-[#F8FAF9] text-[#1E293B] border-[#E2ECE5] hover:bg-[#EFF6F2]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5" />
                          {slot}
                        </span>
                        <span>100% Free with Student ID</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full py-3 bg-[#0E4336] hover:bg-[#073025] text-white text-xs font-bold rounded-xl transition-all shadow-xs"
                >
                  Confirm Appointment
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
