import React, { useState, useEffect } from 'react';
import {
  X,
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageSquare,
  FileText,
  Send,
  Sparkles,
  ShieldCheck,
  Share2,
  Clock,
} from 'lucide-react';
import { Consultation } from '../types';

interface ConsultationRoomModalProps {
  consultation: Consultation | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationRoomModal: React.FC<ConsultationRoomModalProps> = ({
  consultation,
  isOpen,
  onClose,
}) => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [activeTab, setActiveTab] = useState<'chat' | 'notes'>('chat');
  const [sessionSeconds, setSessionSeconds] = useState(145);
  const [chatMessages, setChatMessages] = useState<
    { sender: string; text: string; time: string }[]
  >([
    {
      sender: 'Dr. Rivera',
      text: 'Hello! I have your wellness notes open. Take your time, this is a completely safe and confidential space.',
      time: '10:01 AM',
    },
    {
      sender: 'Student',
      text: 'Thank you Dr. Rivera. I was feeling very panicked about my exams this week.',
      time: '10:02 AM',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [clinicalNotes, setClinicalNotes] = useState(
    'Student presenting with severe test anxiety and sleep disturbance ahead of midterms. Recommended 4-7-8 grounding and Pomodoro method.'
  );

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen || !consultation) return null;

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        sender: 'Dr. Rivera',
        text: inputMsg.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setInputMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#111C18] rounded-3xl w-full max-w-5xl h-[680px] flex flex-col shadow-2xl border border-[#234E40] overflow-hidden text-white">
        {/* Top Room Header */}
        <div className="px-6 py-3.5 bg-[#172B23] border-b border-[#234E40] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2 text-white">
                MindSetu Secure Consultation Room
                <span className="text-[10px] bg-emerald-900/80 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-700">
                  HIPAA / FERPA Encrypted
                </span>
              </h3>
              <div className="text-xs text-[#98D6C0] flex items-center gap-2">
                <span>Student: {consultation.studentName} ({consultation.studentDetails})</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {formatTimer(sessionSeconds)}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Grid: Video Stream (Left) & Clinical Sidebar (Right) */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          {/* Video Stream Stage (7 cols) */}
          <div className="md:col-span-7 bg-[#0B1512] p-4 flex flex-col justify-between relative">
            {/* Student Big Video Frame */}
            <div className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#142E25] to-[#0D1F19] border border-[#214A3D] flex items-center justify-center">
              {isVideoOn ? (
                <div className="text-center space-y-3">
                  <div className="w-24 h-24 rounded-full bg-emerald-700/40 border-2 border-emerald-400/60 flex items-center justify-center mx-auto text-emerald-200 text-3xl font-bold">
                    {consultation.isAnonymous ? '#' : consultation.studentName.charAt(0)}
                  </div>
                  <div className="text-sm font-semibold text-emerald-100">
                    {consultation.studentName}
                  </div>
                  <div className="text-xs text-emerald-400/80 flex items-center justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Audio & Video Connected
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-400 text-xs">
                  <VideoOff className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  Video is paused
                </div>
              )}

              {/* Picture-in-picture Doctor Preview */}
              <div className="absolute bottom-4 right-4 w-32 h-24 rounded-xl bg-[#1C3A30] border-2 border-[#2F6B58] overflow-hidden shadow-lg flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
                  alt="Dr. Rivera"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 left-2 text-[9px] font-bold bg-black/60 px-1 rounded text-white">
                  You (Dr. Rivera)
                </span>
              </div>
            </div>

            {/* Bottom Call Controls Bar */}
            <div className="pt-3 flex items-center justify-center gap-4">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-3 rounded-full transition-all ${
                  isMicOn
                    ? 'bg-[#1D3C31] hover:bg-[#275344] text-emerald-300'
                    : 'bg-rose-600 text-white'
                }`}
                title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
              >
                {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-3 rounded-full transition-all ${
                  isVideoOn
                    ? 'bg-[#1D3C31] hover:bg-[#275344] text-emerald-300'
                    : 'bg-rose-600 text-white'
                }`}
                title={isVideoOn ? 'Turn Off Camera' : 'Turn On Camera'}
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>

              <button
                onClick={onClose}
                className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 shadow-lg transition-all"
              >
                <PhoneOff className="w-4 h-4" />
                <span>End Session</span>
              </button>
            </div>
          </div>

          {/* Right Clinical Sidebar (5 cols): Chat & Notes */}
          <div className="md:col-span-5 bg-[#172B23] border-l border-[#234E40] flex flex-col justify-between">
            {/* Tabs */}
            <div className="flex border-b border-[#234E40] bg-[#14251F]">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'chat'
                    ? 'text-[#98F0C6] border-b-2 border-[#98F0C6] bg-[#172B23]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Live Chat</span>
              </button>

              <button
                onClick={() => setActiveTab('notes')}
                className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'notes'
                    ? 'text-[#98F0C6] border-b-2 border-[#98F0C6] bg-[#172B23]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Counselor Notes</span>
              </button>
            </div>

            {/* Tab 1: Live Chat */}
            {activeTab === 'chat' ? (
              <div className="flex-1 flex flex-col justify-between overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-xl text-xs space-y-1 ${
                        msg.sender.includes('Dr.')
                          ? 'bg-[#214A3D] text-white ml-6 rounded-tr-xs'
                          : 'bg-[#10231C] text-gray-200 mr-6 rounded-tl-xs border border-[#234E40]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] text-[#8ACBB5]">
                        <span className="font-bold">{msg.sender}</span>
                        <span>{msg.time}</span>
                      </div>
                      <p>{msg.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="p-3 bg-[#13241D] border-t border-[#234E40] flex gap-2">
                  <input
                    type="text"
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    placeholder="Type private message..."
                    className="flex-1 px-3 py-2 bg-[#1C362B] text-xs text-white rounded-xl border border-[#2B5B4C] focus:outline-none focus:border-[#98F0C6]"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-[#217058] hover:bg-[#2C8B6E] text-white rounded-xl"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              /* Tab 2: Confidential Counselor Notes */
              <div className="flex-1 p-4 flex flex-col justify-between space-y-3 overflow-y-auto">
                <div className="space-y-3">
                  <div className="text-xs text-[#98D6C0] font-semibold">
                    Confidential Clinical File
                  </div>
                  <div className="bg-[#10231C] p-3 rounded-xl border border-[#234E40] text-xs space-y-1">
                    <div>
                      <span className="text-gray-400">Scheduled for:</span> {consultation.duration}
                    </div>
                    <div>
                      <span className="text-gray-400">Intake Reason:</span> {consultation.notes}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-300">
                      Doctor's Private Observation Notes:
                    </label>
                    <textarea
                      rows={6}
                      value={clinicalNotes}
                      onChange={(e) => setClinicalNotes(e.target.value)}
                      className="w-full p-3 bg-[#10231C] text-xs text-white rounded-xl border border-[#234E40] focus:border-[#98F0C6] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={() => alert('Clinical notes saved securely to student case history.')}
                  className="w-full py-2 bg-[#217058] hover:bg-[#2C8B6E] text-white text-xs font-bold rounded-xl transition-all"
                >
                  Save Notes to Case History
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
