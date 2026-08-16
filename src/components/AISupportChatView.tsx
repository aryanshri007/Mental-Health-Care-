import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Wind,
  Shield,
  Heart,
  BookOpen,
  UserCheck,
  RotateCcw,
  Download,
  Smile,
  Frown,
  Meh,
  SunMedium,
  CheckCircle2,
  AlertTriangle,
  Play,
  Pause,
  Copy,
  Check,
  ChevronRight,
  MessageSquare,
  Bot,
  BrainCircuit,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Counselor } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: string;
  suggestions?: string[];
}

interface AISupportChatViewProps {
  counselors: Counselor[];
  onSelectCounselor: (counselor: Counselor) => void;
  onOpenCrisisModal: () => void;
  onNavigateTab: (tab: string) => void;
}

type SupportMode = 'grounding' | 'academic' | 'cbt' | 'sleep' | 'communication' | 'general';
type ToneSetting = 'compassionate' | 'actionable' | 'reflective';

export const AISupportChatView: React.FC<AISupportChatViewProps> = ({
  counselors,
  onSelectCounselor,
  onOpenCrisisModal,
  onNavigateTab,
}) => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('mindsetu_ai_chat');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [
      {
        id: 'initial-ai',
        role: 'assistant',
        content:
          "Hello, I am your MindSetu AI Support companion. This is your safe, anonymous, and confidential space. You can share what's on your mind, explore grounding exercises, or work through academic stress. How are you feeling today?",
        timestamp: 'Just now',
        suggestions: [
          'I feel overwhelmed with upcoming exams',
          'I need a quick 2-minute grounding exercise',
          'I had an uncomfortable fight with my roommate',
          'Can you help me reframe a negative thought?',
        ],
      },
    ];
  });

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentMode, setCurrentMode] = useState<SupportMode>('general');
  const [currentTone, setCurrentTone] = useState<ToneSetting>('compassionate');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Grounding Tool Widget State
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [breathCount, setBreathCount] = useState(4);
  const [activeGroundingStep, setActiveGroundingStep] = useState<number | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('mindsetu_ai_chat', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Breathing interval
  useEffect(() => {
    if (!isBreathingActive) return;
    const timer = setInterval(() => {
      setBreathCount((prev) => {
        if (prev > 1) return prev - 1;
        setBreathPhase((curr) => {
          if (curr === 'Inhale') return 'Hold';
          if (curr === 'Hold') return 'Exhale';
          if (curr === 'Exhale') return 'Rest';
          return 'Inhale';
        });
        return 4;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isBreathingActive]);

  const supportModes = [
    {
      id: 'general' as SupportMode,
      name: 'Safe Listening & Venting',
      icon: Heart,
      desc: 'Judgment-free emotional validation and reflection.',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      id: 'grounding' as SupportMode,
      name: 'Somatic & Anti-Panic',
      icon: Wind,
      desc: 'Box breathing, sensory grounding & nervous system calming.',
      color: 'bg-teal-50 text-teal-800 border-teal-200',
    },
    {
      id: 'academic' as SupportMode,
      name: 'Academic Overwhelm',
      icon: BookOpen,
      desc: 'Break paralysis into 5-minute atomic micro-steps.',
      color: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    {
      id: 'cbt' as SupportMode,
      name: 'CBT Thought Reframer',
      icon: BrainCircuit,
      desc: 'Spot cognitive distortions and find balanced views.',
      color: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      id: 'sleep' as SupportMode,
      name: 'Nighttime Wind-Down',
      icon: SunMedium,
      desc: 'Quiet racing thoughts and prep for restorative rest.',
      color: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    },
    {
      id: 'communication' as SupportMode,
      name: 'Roommate & Social Scripts',
      icon: MessageSquare,
      desc: 'Draft calm, assertive boundary-setting messages.',
      color: 'bg-purple-50 text-purple-800 border-purple-200',
    },
  ];

  const handleSendMessage = async (customText?: string) => {
    const text = customText || inputMessage.trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: text,
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
          mode: currentMode,
          tone: currentTone,
        }),
      });

      const data = await res.json();
      const aiReply: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply || "I'm listening closely. Take a slow breath. You're doing your best.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
        suggestions:
          currentMode === 'grounding'
            ? ['Guide me through 5-4-3-2-1 grounding', 'Let’s do 1 minute of Box Breathing']
            : currentMode === 'academic'
            ? ['Break down my next 30 minutes', 'Help me overcome perfectionism fear']
            : currentMode === 'cbt'
            ? ['What is the realistic worst/best case?', 'How can I treat myself like a close friend?']
            : ['Tell me more about that', 'What else is coming up for you?'],
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.error('AI chat error:', err);
      const fallbackReply: Message = {
        id: `ai-err-${Date.now()}`,
        role: 'assistant',
        content:
          "I hear you completely. When things feel overwhelming, taking even a single mindful breath creates space between you and your stress. Let's take that breath together. What is one small thing that would feel nourishing right now?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Clear your conversation history for privacy?')) {
      const resetMsg: Message = {
        id: `reset-${Date.now()}`,
        role: 'assistant',
        content:
          "Conversation cleared. I'm here fresh whenever you're ready. What would you like to explore?",
        timestamp: 'Just now',
        suggestions: [
          'I need help calming my anxiety',
          'I’m feeling stuck on coursework',
          'I want to try a somatic breathing exercise',
        ],
      };
      setMessages([resetMsg]);
      localStorage.removeItem('mindsetu_ai_chat');
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportChat = () => {
    const textContent = messages
      .map((m) => `[${m.timestamp}] ${m.role === 'user' ? 'Student' : 'MindSetu AI'}:\n${m.content}\n`)
      .join('\n-------------------\n\n');
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mindsetu-ai-session-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const sensorySteps = [
    { count: 5, label: 'Things you can SEE', hint: 'Look around. Notice colors, shapes, shadows, or textures.' },
    { count: 4, label: 'Things you can FEEL', hint: 'Feel your clothes, feet on the floor, or the cool air.' },
    { count: 3, label: 'Things you can HEAR', hint: 'Listen for subtle distant noises, hum of AC, or birds.' },
    { count: 2, label: 'Things you can SMELL', hint: 'A cup of tea, laundry, fresh air, or your hands.' },
    { count: 1, label: 'Thing you can TASTE', hint: 'A sip of cold water, mint, or the current taste in your mouth.' },
  ];

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Top Space Header */}
      <div className="bg-gradient-to-r from-[#0E4336] via-[#115343] to-[#0A3329] rounded-3xl p-6 lg:p-8 text-white shadow-sm border border-[#1B5E4F] relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-[#98F0C6]/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 text-xs font-semibold text-[#98F0C6]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Support Companion Space • Powered by Gemini</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold font-heading tracking-tight">
              MindSetu AI Sanctuary
            </h1>
            <p className="text-sm text-[#C6EFE0] max-w-2xl leading-relaxed">
              Your 24/7 confidential space to decompress, deconstruct academic anxiety, reframe difficult thoughts, and practice somatic grounding without judgment.
            </p>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
            <button
              onClick={handleExportChat}
              title="Export Conversation Transcript"
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 transition-all shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={handleClearChat}
              title="Clear Conversation History"
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-rose-500/30 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 transition-all shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              onClick={onOpenCrisisModal}
              className="px-4 py-2 rounded-xl bg-[#BE123C] hover:bg-[#9F1239] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>24/7 Crisis Lifeline</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Tools + Center Chat + Right Human Care */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: AI Support Modes & Somatic Grounding Widgets (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Mode Selector Card */}
          <div className="bg-white rounded-3xl p-5 border border-[#E2ECE5] space-y-3.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                Support Modes
              </h2>
              <span className="text-[10px] font-bold text-[#0E513F] bg-[#E8F8F0] px-2 py-0.5 rounded-full">
                Active Mode
              </span>
            </div>

            <div className="space-y-2">
              {supportModes.map((mode) => {
                const Icon = mode.icon;
                const isSelected = currentMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => {
                      setCurrentMode(mode.id);
                      if (mode.id === 'grounding') {
                        setIsBreathingActive(true);
                      }
                    }}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 group ${
                      isSelected
                        ? 'bg-[#EBF7F1] border-[#10B981] shadow-2xs'
                        : 'bg-[#F9FCFA] border-[#E8F0EB] hover:bg-white hover:border-[#CFE4D7]'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-[#0E4336] text-white' : 'bg-[#E5F4ED] text-[#0E513F]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[#1E293B] group-hover:text-[#0E4336] flex items-center justify-between">
                        <span>{mode.name}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-[#64748B] leading-relaxed line-clamp-2 mt-0.5">
                        {mode.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Somatic Grounding Tool */}
          <div className="bg-white rounded-3xl p-5 border border-[#E2ECE5] space-y-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Wind className="w-4 h-4" />
                </div>
                <h2 className="text-sm font-bold text-[#1E293B]">
                  Box Breathing Coach
                </h2>
              </div>
              <button
                onClick={() => setIsBreathingActive(!isBreathingActive)}
                className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isBreathingActive
                    ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                    : 'bg-[#0E4336] text-white hover:bg-[#082C23]'
                }`}
              >
                {isBreathingActive ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Start Drill</span>
                  </>
                )}
              </button>
            </div>

            {/* Visual Breathing Ring */}
            <div className="flex flex-col items-center justify-center py-4 bg-gradient-to-b from-[#F0FDF4] to-[#E6F8EE] rounded-2xl border border-[#D5EEDB]">
              <div
                className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all duration-1000 border-4 ${
                  isBreathingActive && breathPhase === 'Inhale'
                    ? 'scale-110 bg-emerald-200/60 border-emerald-500 shadow-md'
                    : isBreathingActive && breathPhase === 'Hold'
                    ? 'scale-105 bg-teal-200/60 border-teal-500 shadow-sm'
                    : isBreathingActive && breathPhase === 'Exhale'
                    ? 'scale-95 bg-cyan-200/50 border-cyan-500'
                    : 'scale-90 bg-emerald-100/50 border-emerald-300'
                }`}
              >
                <span className="text-xs font-extrabold text-[#0E4336] tracking-wider uppercase">
                  {isBreathingActive ? breathPhase : 'Ready'}
                </span>
                <span className="text-2xl font-black text-[#0A3D2F]">
                  {isBreathingActive ? `${breathCount}s` : '4-4-4'}
                </span>
              </div>
              <p className="text-[11px] text-[#3D6659] text-center mt-3 max-w-[200px]">
                {isBreathingActive
                  ? breathPhase === 'Inhale'
                    ? 'Breathe in slowly through your nose...'
                    : breathPhase === 'Hold'
                    ? 'Hold your breath gently. Relax your shoulders.'
                    : breathPhase === 'Exhale'
                    ? 'Exhale smoothly through parted lips...'
                    : 'Rest and pause before the next cycle.'
                  : '4-second Box Breathing regulates vagus nerve stimulation.'}
              </p>
            </div>

            {/* 5-4-3-2-1 Sensory Grounding Expander */}
            <div className="space-y-2 pt-2 border-t border-[#EEF4F0]">
              <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
                <span>5-4-3-2-1 Sensory Check</span>
                <span className="text-[10px] text-[#0E513F] bg-[#E8F8F0] px-2 py-0.5 rounded-full font-semibold">
                  Panic Reliever
                </span>
              </div>

              <div className="space-y-1.5">
                {sensorySteps.map((step, idx) => (
                  <div
                    key={step.count}
                    onClick={() => setActiveGroundingStep(activeGroundingStep === idx ? null : idx)}
                    className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                      activeGroundingStep === idx
                        ? 'bg-[#EBF7F1] border-emerald-400'
                        : 'bg-[#F9FAF9] border-[#E8ECE9] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#1E293B]">
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#D4EFE2] text-[#0B4A3A] flex items-center justify-center text-[10px] font-black">
                          {step.count}
                        </span>
                        {step.label}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                          activeGroundingStep === idx ? 'rotate-90 text-emerald-600' : ''
                        }`}
                      />
                    </div>
                    {activeGroundingStep === idx && (
                      <p className="text-[11px] text-[#475569] mt-2 pl-7 leading-relaxed">
                        {step.hint}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Mood Pulse */}
          <div className="bg-[#F6FAF8] rounded-3xl p-4 border border-[#E0EBE4] space-y-2.5">
            <div className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
              Quick Mood Check-in
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { label: 'Anxious', emoji: '😰', prompt: 'I feel high anxiety in my body right now.' },
                { label: 'Overwhelmed', emoji: '🤯', prompt: 'I have too much on my plate and feel frozen.' },
                { label: 'Low Energy', emoji: '🌧️', prompt: 'I feel exhausted and unmotivated today.' },
                { label: 'Calm', emoji: '🌱', prompt: 'I feel relatively peaceful and want to reflect.' },
              ].map((m) => (
                <button
                  key={m.label}
                  onClick={() => {
                    setSelectedMood(m.label);
                    handleSendMessage(m.prompt);
                  }}
                  className={`p-2 rounded-xl text-center border transition-all ${
                    selectedMood === m.label
                      ? 'bg-[#0E4336] text-white border-[#0E4336]'
                      : 'bg-white text-[#1E293B] border-[#E2ECE5] hover:border-emerald-400 hover:shadow-2xs'
                  }`}
                >
                  <div className="text-lg">{m.emoji}</div>
                  <div className="text-[10px] font-bold truncate mt-0.5">{m.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center & Right Column: Interactive Chat Conversation Space (8 cols on lg) */}
        <div className="lg:col-span-8 flex flex-col bg-white rounded-3xl border border-[#E2ECE5] shadow-xs min-h-[680px] h-[calc(100vh-220px)] overflow-hidden">
          {/* Chat Window Top Bar */}
          <div className="px-6 py-4 border-b border-[#EAF0EC] bg-[#FAFCFB] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#0E4336] to-[#1AB380] flex items-center justify-center text-white shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-[#0F2922]">MindSetu AI Companion</h2>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-medium text-emerald-700">Online 24/7</span>
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Encrypted & Anonymous • Mode:{' '}
                  <span className="font-semibold text-[#0E4336]">
                    {supportModes.find((m) => m.id === currentMode)?.name}
                  </span>
                </p>
              </div>
            </div>

            {/* Tone Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#64748B] font-medium hidden sm:inline">Tone:</span>
              <div className="flex items-center bg-[#EDF4F0] p-1 rounded-xl text-xs font-semibold text-[#0E513F]">
                {(['compassionate', 'actionable', 'reflective'] as ToneSetting[]).map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setCurrentTone(tone)}
                    className={`px-2.5 py-1 rounded-lg capitalize transition-all ${
                      currentTone === tone
                        ? 'bg-white text-[#0A3D2F] shadow-2xs font-bold'
                        : 'text-[#475569] hover:text-[#0A3D2F]'
                    }`}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Messages Feed */}
          <div className="flex-1 p-6 overflow-y-auto space-y-5 bg-[#F9FBFA]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isUser
                        ? 'bg-[#0E4336] text-white'
                        : 'bg-gradient-to-br from-[#10B981] to-[#0E513F] text-white'
                    }`}
                  >
                    {isUser ? 'You' : <Sparkles className="w-4 h-4" />}
                  </div>

                  {/* Bubble Container */}
                  <div className={`space-y-1.5 max-w-[85%] sm:max-w-[75%]`}>
                    <div
                      className={`p-4 rounded-2xl text-xs leading-relaxed ${
                        isUser
                          ? 'bg-[#0E4336] text-white rounded-tr-xs shadow-2xs'
                          : 'bg-white text-[#1E293B] rounded-tl-xs border border-[#E2ECE5] shadow-2xs'
                      }`}
                    >
                      <div className="whitespace-pre-line">{msg.content}</div>

                      {/* AI Copy & timestamp actions */}
                      {!isUser && (
                        <div className="mt-3 pt-2.5 border-t border-[#F0F5F2] flex items-center justify-between text-[10px] text-[#94A3B8]">
                          <span>{msg.timestamp}</span>
                          <button
                            onClick={() => handleCopyMessage(msg.id, msg.content)}
                            className="flex items-center gap-1 hover:text-[#0E513F] transition-colors"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-600 font-bold">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Follow-up Suggestion Chips from AI */}
                    {!isUser && msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.suggestions.map((sug, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(sug)}
                            className="px-2.5 py-1 rounded-full text-[11px] bg-white hover:bg-[#E8F8F0] text-[#0E513F] border border-[#CCE8DC] transition-all font-medium flex items-center gap-1 shadow-2xs active:scale-95"
                          >
                            <span>{sug}</span>
                            <ChevronRight className="w-3 h-3 text-emerald-500" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Live Generating Loading Indicator */}
            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-xs p-4 border border-[#E2ECE5] shadow-2xs space-y-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span className="text-[11px] text-[#64748B] italic">
                    MindSetu AI is reflecting with care...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Prompts Drawer */}
          <div className="px-6 py-2 bg-[#FAFCFB] border-t border-[#EEF4F0] flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[11px] font-bold text-[#64748B] shrink-0 uppercase tracking-wider">
              Ideas:
            </span>
            {[
              'I feel imposter syndrome in my lectures',
              'Can you guide a 3-minute somatic reset?',
              'How to structure my studying when anxious?',
              'How to set boundaries with a noisy roommate?',
            ].map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                className="px-3 py-1 bg-white hover:bg-[#E8F8F0] border border-[#E2ECE5] hover:border-emerald-300 rounded-full text-xs text-[#335C50] font-medium whitespace-nowrap transition-all shadow-2xs"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Message Input Form */}
          <div className="p-4 bg-white border-t border-[#EAF0EC] shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-end gap-3"
            >
              <div className="flex-1 bg-[#F5F9F7] rounded-2xl p-2 border border-[#DAE8DF] focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Share what's on your mind... (Press Enter to send, Shift+Enter for newline)"
                  rows={2}
                  className="w-full bg-transparent text-xs text-[#0F2922] focus:outline-none placeholder-[#718E84] resize-none leading-relaxed px-2 py-1"
                />
                <div className="flex items-center justify-between px-2 pt-1 border-t border-[#E8F0EB] text-[10px] text-[#718E84]">
                  <span>Protected by Student Privacy • 100% Anonymous</span>
                  <span>{inputMessage.length} characters</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="px-5 py-3.5 bg-[#0E4336] hover:bg-[#082C23] disabled:opacity-40 disabled:hover:bg-[#0E4336] text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs shrink-0 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bridge: Connect with Human Counselor or Explore Resources */}
      <div className="bg-gradient-to-r from-[#EBF7F1] to-[#DDF2E7] rounded-3xl p-6 border border-[#CEE9DC] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E513F] uppercase tracking-wider">
            <UserCheck className="w-4 h-4 text-emerald-600" />
            <span>Need deeper, licensed human support?</span>
          </div>
          <h3 className="text-lg font-bold text-[#0D3B2F] font-heading">
            Connect with a verified campus psychologist or counselor.
          </h3>
          <p className="text-xs text-[#4A7265] max-w-2xl">
            AI support is a grounding tool. For ongoing therapy, crisis intervention, or academic accommodations, our network of verified university mental health professionals is here for you.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigateTab('counselors')}
            className="px-5 py-2.5 bg-[#0E4336] hover:bg-[#082C23] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
          >
            <UserCheck className="w-4 h-4" />
            <span>Browse Counselors</span>
          </button>
          <button
            onClick={() => onNavigateTab('resources')}
            className="px-4 py-2.5 bg-white hover:bg-white/80 text-[#0E4336] border border-[#CCE8DC] text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            <span>Coping Guides</span>
          </button>
        </div>
      </div>
    </div>
  );
};
