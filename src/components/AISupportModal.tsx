import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Sparkles,
  Bot,
  Heart,
  ShieldCheck,
  RefreshCw,
  Wind,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

interface AISupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCrisis: () => void;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AISupportModal: React.FC<AISupportModalProps> = ({
  isOpen,
  onClose,
  onOpenCrisis,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hello, I'm your MindSetu AI Support companion. I'm here 24/7 to listen without judgment, guide you through grounding exercises, or help reframe stressful moments. How are you feeling right now?",
      timestamp: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isBreathingMode, setIsBreathingMode] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [breathSeconds, setBreathSeconds] = useState(4);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Breathing loop timer
  useEffect(() => {
    if (!isBreathingMode) return;
    const interval = setInterval(() => {
      setBreathSeconds((prev) => {
        if (prev > 1) return prev - 1;
        setBreathPhase((current) => {
          if (current === 'Inhale') return 'Hold';
          if (current === 'Hold') return 'Exhale';
          if (current === 'Exhale') return 'Rest';
          return 'Inhale';
        });
        return 4;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isBreathingMode]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: text,
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const aiReply: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply || "I hear you. Take a slow breath. You're doing your best and that is enough.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      const fallbackMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          "I hear you completely. When academic stress builds up, pausing for even 60 seconds of diaphragmatic breathing can help calm your nervous system. Would you like to try our guided breathing exercise right now?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'I feel overwhelmed by my finals',
    'I am having trouble sleeping from anxiety',
    'How do I deal with imposter syndrome?',
    'Start 4-4-4 Box Breathing',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-2xl h-[620px] flex flex-col shadow-2xl border border-[#D5EADB] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#145344] to-[#1E7562] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#98F0C6] border border-white/20">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold font-heading">MindSetu AI Support</h3>
                <span className="text-[10px] font-semibold bg-[#98F0C6] text-[#0A3D2F] px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> 24/7 Companion
                </span>
              </div>
              <p className="text-xs text-[#A2D9C8]">Safe, anonymous, confidential peer guidance</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBreathingMode(!isBreathingMode)}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isBreathingMode
                  ? 'bg-[#98F0C6] text-[#0E4336]'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title="Toggle Grounding Breathing Tool"
            >
              <Wind className="w-4 h-4" />
              <span className="hidden sm:inline">Grounding</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Breathing Grounding Mini Visualizer overlay */}
        {isBreathingMode && (
          <div className="bg-[#E9F7F1] p-4 border-b border-[#CCEFE0] flex items-center justify-between animate-in slide-in-from-top duration-200">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-full bg-[#10B981] flex items-center justify-center text-white font-bold text-xs shadow-md transition-all duration-1000 ${
                  breathPhase === 'Inhale'
                    ? 'scale-125 bg-emerald-500'
                    : breathPhase === 'Hold'
                    ? 'scale-110 bg-teal-600'
                    : breathPhase === 'Exhale'
                    ? 'scale-90 bg-emerald-700'
                    : 'scale-100 bg-emerald-600'
                }`}
              >
                {breathSeconds}s
              </div>
              <div>
                <div className="text-xs font-bold text-[#0E4336]">
                  4-4-4 Box Breathing: <span className="underline">{breathPhase}</span>
                </div>
                <div className="text-[11px] text-[#477063]">
                  {breathPhase === 'Inhale' && 'Slowly breathe in through your nose...'}
                  {breathPhase === 'Hold' && 'Gently hold your breath calmly...'}
                  {breathPhase === 'Exhale' && 'Slowly release through your mouth...'}
                  {breathPhase === 'Rest' && 'Pause and let your shoulders drop...'}
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsBreathingMode(false)}
              className="text-xs text-[#0E513F] font-semibold hover:underline"
            >
              Done
            </button>
          </div>
        )}

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#F8FAF9]">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#E5F6EE] flex items-center justify-center text-[#0E513F] shrink-0 mt-0.5 border border-[#CCEFE0]">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#0E4336] text-white rounded-tr-xs shadow-xs'
                    : 'bg-white text-[#1E293B] border border-[#E2ECE5] rounded-tl-xs shadow-2xs'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
                <span
                  className={`block text-[10px] mt-1.5 text-right ${
                    m.role === 'user' ? 'text-white/70' : 'text-[#94A3B8]'
                  }`}
                >
                  {m.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-[#E5F6EE] flex items-center justify-center text-[#0E513F] shrink-0 border border-[#CCEFE0]">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className="bg-white rounded-2xl p-3 border border-[#E2ECE5] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse delay-150" />
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse delay-300" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Prompts */}
        <div className="px-5 py-2.5 bg-white border-t border-[#EDF3EF] flex gap-2 overflow-x-auto scrollbar-none">
          {quickPrompts.map((p) => (
            <button
              key={p}
              onClick={() => {
                if (p.includes('Breathing')) {
                  setIsBreathingMode(true);
                } else {
                  handleSendMessage(p);
                }
              }}
              className="text-xs bg-[#F0F6F3] hover:bg-[#E2EFE8] text-[#0E513F] px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-colors border border-[#DBE9E0]"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-[#E5ECE8] space-y-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              id="ai-support-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type what's on your mind..."
              className="flex-1 px-4 py-3 bg-[#F6FAF8] text-sm text-[#1E293B] rounded-2xl border border-[#D8E6DE] focus:border-[#98F0C6] focus:ring-2 focus:ring-[#98F0C6]/40 focus:outline-none placeholder-[#94A3B8]"
            />
            <button
              type="submit"
              id="ai-support-send-btn"
              disabled={!inputValue.trim() || isLoading}
              className="p-3 bg-[#0E4336] hover:bg-[#083026] disabled:opacity-40 text-white rounded-2xl shadow-xs transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-[#64748B] px-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              100% Anonymous & Private
            </span>
            <button
              onClick={onOpenCrisis}
              className="text-rose-600 font-semibold hover:underline flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              In Crisis? Get 988 Hotlines
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
