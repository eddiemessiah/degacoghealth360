
import React from 'react';
import { NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { NAVIGATION_ITEMS } from '../../constants';
import { UserRole } from '../../types';

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const filteredItems = NAVIGATION_ITEMS.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-dark border-r border-white/10 z-50 hidden lg:flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center blue-glow">
          <Icons.Activity className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">Degacog360</h1>
          <p className="text-[10px] text-blue-400 font-medium tracking-widest uppercase">Healthcare OS</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => {
          const IconComponent = (Icons as any)[item.icon];
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
                ${isActive 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'}
              `}
            >
              <IconComponent size={20} className="transition-transform group-hover:scale-110" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5">
        <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 p-4 rounded-2xl border border-white/5">
          <p className="text-xs text-blue-300 font-semibold mb-1">PRO PLAN</p>
          <p className="text-[10px] text-slate-400 mb-3">Institutional access active</p>
          <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all">
            Contact Support
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
