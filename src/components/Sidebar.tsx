import React from 'react';
import {
  Home,
  Compass,
  PenSquare,
  Sparkles,
  UserPlus,
  History,
  Bookmark,
  FileText,
  LogIn,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { MindSetuLogo } from './MindSetuLogo';
import { UserRole } from '../types';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  userRole: UserRole;
  onToggleRole: () => void;
  onOpenAskModal: () => void;
  onOpenAIModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  userRole,
  onToggleRole,
  onOpenAskModal,
  onOpenAIModal,
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore Questions', icon: Compass },
    { id: 'ai-support', label: 'AI Support Chatbot', icon: Sparkles },
    { id: 'ask', label: 'Ask Anonymously', icon: PenSquare, action: onOpenAskModal },
    { id: 'counselors', label: 'Find a Counselor', icon: UserPlus },
    { id: 'activity', label: 'My Activity', icon: History },
    { id: 'saved', label: 'Saved Posts', icon: Bookmark },
    { id: 'resources', label: 'Resources', icon: FileText },
  ];

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-[#E5ECE8] min-h-screen flex flex-col justify-between p-5 select-none sticky top-0 h-screen overflow-y-auto">
      {/* Top Section */}
      <div className="space-y-7">
        {/* Logo */}
        <div className="px-2 pt-1 flex items-center cursor-pointer" onClick={() => onSelectTab('home')}>
          <MindSetuLogo size="md" />
        </div>

        {/* Navigation List */}
        <nav className="space-y-1.5" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  if (item.action) {
                    item.action();
                  } else {
                    onSelectTab(item.id);
                  }
                }}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                  isActive
                    ? 'bg-[#98F0C6] text-[#0A3D2F] shadow-xs'
                    : 'text-[#475569] hover:bg-[#F0F5F2] hover:text-[#0A3D2F]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-[#0A3D2F]' : 'text-[#64748B] group-hover:text-[#0A3D2F]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="pt-4 space-y-4 border-t border-[#EDF2EF]">
        {/* Role Switcher Box matching screenshot */}
        <div className="bg-[#F1F6F3] p-3.5 rounded-2xl border border-[#E2ECE5]">
          <div className="text-[11px] font-semibold text-[#64748B] tracking-wider uppercase mb-1">
            {userRole === 'student' ? 'For Counselors' : 'For Students'}
          </div>
          <button
            id="role-switch-btn"
            onClick={onToggleRole}
            className="w-full flex items-center justify-between text-xs font-semibold text-[#0E513F] hover:text-[#083629] transition-colors py-1 group"
          >
            <span className="flex items-center gap-1.5">
              {userRole === 'student' ? (
                <>
                  <LogIn className="w-3.5 h-3.5" />
                  Counselor Login
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Switch to Student View
                </>
              )}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* User Profile Card */}
        <div className="flex items-center gap-3 px-1 py-1.5 rounded-xl hover:bg-[#F8FAF9] cursor-pointer transition-colors">
          <img
            src={
              userRole === 'student'
                ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
                : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80'
            }
            alt="User Avatar"
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-[#1E293B] truncate">
              {userRole === 'student' ? 'Alex Rivera' : 'Dr. Alex Rivera'}
            </h4>
            <p className="text-xs text-[#64748B] truncate">
              {userRole === 'student' ? 'Student User' : 'Licensed Counselor'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
