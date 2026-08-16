import React, { useState } from 'react';
import { X, Calendar, Clock, Plus, Trash2, CheckCircle2 } from 'lucide-react';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose }) => {
  const [slots, setSlots] = useState([
    { id: '1', day: 'Today', time: '10:00 AM - 10:45 AM', type: 'Video', booked: true, student: 'Sarah J.' },
    { id: '2', day: 'Today', time: '11:30 AM - 12:00 PM', type: 'Chat', booked: true, student: 'Anonymous (#4928A)' },
    { id: '3', day: 'Today', time: '02:00 PM - 02:45 PM', type: 'Video', booked: true, student: 'Marcus C.' },
    { id: '4', day: 'Tomorrow', time: '09:00 AM - 09:45 AM', type: 'Video', booked: false },
    { id: '5', day: 'Tomorrow', time: '02:30 PM - 03:15 PM', type: 'Chat', booked: false },
  ]);
  const [newTime, setNewTime] = useState('');
  const [newDay, setNewDay] = useState('Tomorrow');

  if (!isOpen) return null;

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTime) return;
    setSlots((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        day: newDay,
        time: newTime,
        type: 'Video',
        booked: false,
      },
    ]);
    setNewTime('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-[#D5EADB] overflow-hidden">
        <div className="p-6 bg-[#F8FAF9] border-b border-[#E5ECE8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F8F0] text-[#0E4336] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F2922]">Manage Clinic Schedule</h3>
              <p className="text-xs text-[#52796F]">Dr. Rivera's active consultation slots</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {/* Add Slot Form */}
          <form onSubmit={handleAddSlot} className="flex gap-2">
            <select
              value={newDay}
              onChange={(e) => setNewDay(e.target.value)}
              className="px-3 py-2 bg-[#F8FAF9] text-xs font-semibold text-[#1E293B] rounded-xl border border-[#DCE8E1]"
            >
              <option>Today</option>
              <option>Tomorrow</option>
              <option>Thursday</option>
              <option>Friday</option>
            </select>
            <input
              type="text"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              placeholder="e.g. 04:00 PM - 04:45 PM"
              className="flex-1 px-3 py-2 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#0E4336] text-white text-xs font-bold rounded-xl flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>

          {/* Current Slots List */}
          <div className="space-y-2">
            {slots.map((s) => (
              <div
                key={s.id}
                className="p-3 rounded-xl bg-[#F8FAF9] border border-[#E5ECE8] flex items-center justify-between text-xs"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-[#0F2922]">
                    {s.day} • {s.time}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {s.booked ? (
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Booked by {s.student}
                      </span>
                    ) : (
                      <span className="text-[#0E4336] bg-[#E8F8F0] px-2 py-0.5 rounded">
                        Available for students
                      </span>
                    )}
                  </div>
                </div>

                {!s.booked && (
                  <button
                    onClick={() => setSlots(slots.filter((item) => item.id !== s.id))}
                    className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-gray-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-[#F8FAF9] border-t border-[#E5ECE8] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#0E4336] text-white text-xs font-bold rounded-xl"
          >
            Save Schedule
          </button>
        </div>
      </div>
    </div>
  );
};
