
import React, { useState } from 'react';
import { Bell, Search, LogOut, ChevronDown, User, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { ROLE_LABELS } from '../../constants';

const TopNav: React.FC = () => {
  const { user, logout, setRole } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  return (
    <header className="h-16 glass-dark border-b border-white/10 sticky top-0 z-40 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search patients, records, or tools..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Role Switcher (Developer Helper) */}
        <div className="relative">
          <button 
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs font-bold hover:bg-orange-500/20 transition-all"
          >
            <Shield size={14} />
            <span>Switch Role</span>
          </button>
          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 glass-dark border border-white/10 rounded-xl shadow-2xl py-2 overflow-hidden z-50">
              {Object.values(UserRole).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    setRole(role);
                    setRoleMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:bg-white/5 transition-colors"
                >
                  {ROLE_LABELS[role]}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-900"></span>
        </button>

        <div className="h-8 w-px bg-white/10 mx-2"></div>

        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 p-1 rounded-full hover:bg-white/5 transition-all"
          >
            <img 
              src={user?.avatar_url || 'https://picsum.photos/200'} 
              alt="Avatar" 
              className="w-8 h-8 rounded-full border border-blue-500/30"
            />
            <div className="text-left hidden sm:block">
              <p className="text-xs font-bold text-white leading-tight">{user?.full_name}</p>
              <p className="text-[10px] text-blue-400 font-medium uppercase">{user && ROLE_LABELS[user.role]}</p>
            </div>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 glass-dark border border-white/10 rounded-xl shadow-2xl py-2 z-50">
              <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-300 hover:bg-white/5 transition-colors">
                <User size={16} /> Profile
              </button>
              <button 
                onClick={() => logout()}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;
