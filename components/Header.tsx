import React from 'react';
import { Plus, Settings } from 'lucide-react';

interface HeaderProps {
  title: string;
  onAddAgent: () => void;
  onSettings: () => void;
  isDark?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, onAddAgent, onSettings, isDark }) => {
  return (
    <header className="px-8 py-6 flex items-center justify-between gap-6 z-20">
      <div className="flex-1">
        <h2 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-slate-100' : 'text-gray-800'}`}>{title}</h2>
        <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Manage and monitor your remote endpoints.</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Actions */}
        <button
          onClick={onAddAgent}
          className="hidden sm:flex bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-blue-500/20 items-center gap-2 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Add Connection</span>
        </button>

        <button
          onClick={onSettings}
          className={`p-2.5 rounded-xl transition-all ${isDark ? 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700' : 'bg-white text-gray-500 hover:text-blue-600 hover:hover:bg-blue-50 border border-gray-200'}`}
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
