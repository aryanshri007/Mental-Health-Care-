import React, { useState } from 'react';
import { Search, Bell, Smartphone, Monitor, AlertCircle, Sparkles, CheckCheck } from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  userRole: UserRole;
  onToggleRole: () => void;
  isMobilePreview: boolean;
  onToggleMobilePreview: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCrisisModal: () => void;
  onOpenAIModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  userRole,
  onToggleRole,
  isMobilePreview,
  onToggleMobilePreview,
  searchQuery,
  onSearchChange,
  onOpenCrisisModal,
  onOpenAIModal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);

  const notifications = [
    {
      id: '1',
      title: 'Dr. Ananya Sharma replied to your post',
      time: '15m ago',
      unread: true,
    },
    {
      id: '2',
      title: 'Consultation confirmed for 10:00 AM today',
      time: '1h ago',
      unread: true,
    },
    {
      id: '3',
      title: 'New anonymous question in Anxiety & Academics',
      time: '3h ago',
      unread: false,
    },
  ];

  return (
    <header className="h-16 px-6 lg:px-10 bg-white/90 backdrop-blur-md border-b border-[#E8EFEA] flex items-center justify-between sticky top-0 z-30">
      {/* Search Input */}
      <div className="relative max-w-md w-full">
        <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          id="global-search-input"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search topics, questions, counselors, or coping guides..."
          className="w-full pl-10 pr-4 py-2 bg-[#F6FAF7] hover:bg-[#EFF6F2] focus:bg-white text-sm text-[#1E293B] rounded-full border border-transparent focus:border-[#98F0C6] focus:ring-2 focus:ring-[#98F0C6]/30 focus:outline-none transition-all placeholder-[#94A3B8]"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Responsive vs Mobile Simulator Toggle */}
        <div className="hidden sm:flex items-center bg-[#F1F6F3] p-1 rounded-xl border border-[#E2ECE5]">
          <button
            id="view-desktop-btn"
            onClick={() => isMobilePreview && onToggleMobilePreview()}
            title="Desktop View"
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
              !isMobilePreview
                ? 'bg-white text-[#0E513F] shadow-xs'
                : 'text-[#64748B] hover:text-[#0E513F]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Desktop</span>
          </button>
          <button
            id="view-mobile-btn"
            onClick={() => !isMobilePreview && onToggleMobilePreview()}
            title="Mobile Screen View"
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
              isMobilePreview
                ? 'bg-white text-[#0E513F] shadow-xs'
                : 'text-[#64748B] hover:text-[#0E513F]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Mobile Screen</span>
          </button>
        </div>

        {/* AI Quick Buddy trigger */}
        <button
          id="header-ai-btn"
          onClick={onOpenAIModal}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#EAF8F1] to-[#D5F5E3] hover:from-[#D5F5E3] hover:to-[#BFF0D4] text-[#0E513F] text-xs font-semibold rounded-full border border-[#BDEFD4] transition-all shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>AI Support</span>
        </button>

        {/* In Crisis Button */}
        <button
          id="header-crisis-btn"
          onClick={onOpenCrisisModal}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#BE123C] text-xs font-semibold rounded-full border border-[#FECDD3] transition-all shadow-xs"
        >
          <AlertCircle className="w-3.5 h-3.5 text-[#E11D48]" />
          <span>In Crisis?</span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="header-notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full hover:bg-[#F1F6F3] text-[#475569] hover:text-[#0E513F] transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#E5ECE8] p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-[#EDF2EF]">
                <h4 className="text-sm font-bold text-[#1E293B]">Notifications</h4>
                <button
                  onClick={() => setUnreadCount(0)}
                  className="text-xs text-[#0E513F] hover:underline flex items-center gap-1 font-medium"
                >
                  <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                </button>
              </div>
              <div className="divide-y divide-[#F1F6F3] max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="py-2.5 hover:bg-[#F8FAF9] rounded-lg px-2 transition-colors">
                    <p className="text-xs font-medium text-[#1E293B]">{n.title}</p>
                    <span className="text-[10px] text-[#94A3B8]">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
