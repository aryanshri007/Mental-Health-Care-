import React, { useState, useEffect } from 'react';
import {
  X,
  Phone,
  MessageSquare,
  AlertTriangle,
  Heart,
  Wind,
  Shield,
  ExternalLink,
} from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../data/mockData';

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CrisisModal: React.FC<CrisisModalProps> = ({ isOpen, onClose }) => {
  const [seconds, setSeconds] = useState(4);
  const [step, setStep] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Hold Again'>('Inhale');

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev > 1) return prev - 1;
        setStep((current) => {
          if (current === 'Inhale') return 'Hold';
          if (current === 'Hold') return 'Exhale';
          if (current === 'Exhale') return 'Hold Again';
          return 'Inhale';
        });
        return 4;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border border-rose-200 overflow-hidden">
        {/* Urgent Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-rose-700 to-rose-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-rose-200">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold font-heading">
                Immediate Crisis & Support Resources
              </h3>
              <p className="text-xs text-rose-200">
                You are not alone. Confidential, free help is available 24/7.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Calming Breathing Box */}
          <div className="p-5 rounded-2xl bg-[#FFF1F2] border border-rose-200 flex flex-col sm:flex-row items-center gap-5">
            <div
              className={`w-20 h-20 rounded-full bg-rose-600 flex flex-col items-center justify-center text-white font-bold text-center shadow-lg transition-all duration-1000 ${
                step === 'Inhale' ? 'scale-110 bg-rose-500' : 'scale-95 bg-rose-700'
              }`}
            >
              <span className="text-xs font-medium">{step}</span>
              <span className="text-xl">{seconds}s</span>
            </div>

            <div className="space-y-1 text-center sm:text-left">
              <div className="text-sm font-bold text-[#881337] flex items-center justify-center sm:justify-start gap-1.5">
                <Wind className="w-4 h-4" />
                <span>Take a grounding breath before taking the next step.</span>
              </div>
              <p className="text-xs text-[#9F1239] leading-relaxed">
                Put your feet flat on the ground. You have made it through 100% of your hardest days so far. We are here to get through this together.
              </p>
            </div>
          </div>

          {/* Emergency Hotlines Directory */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Direct Lifelines & SMS Support
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {EMERGENCY_CONTACTS.map((contact) => (
                <div
                  key={contact.id}
                  className="p-4 rounded-2xl bg-[#FAFBFB] border border-[#E5ECE8] hover:border-rose-300 transition-all space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1E293B]">
                      {contact.name}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {contact.available}
                    </span>
                  </div>

                  <p className="text-xs text-[#64748B] line-clamp-2">
                    {contact.description}
                  </p>

                  <a
                    href={contact.number.startsWith('Text') ? 'sms:741741' : `tel:${contact.number}`}
                    className="w-full py-2 bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    {contact.number.startsWith('Text') ? (
                      <MessageSquare className="w-3.5 h-3.5" />
                    ) : (
                      <Phone className="w-3.5 h-3.5" />
                    )}
                    <span>{contact.number}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F8FAF9] border-t border-[#E5ECE8] flex items-center justify-between text-xs text-[#64748B]">
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-600" />
            Calls and texts are confidential and toll-free.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#0E4336] text-white text-xs font-bold rounded-xl"
          >
            I'm Safe Now
          </button>
        </div>
      </div>
    </div>
  );
};
