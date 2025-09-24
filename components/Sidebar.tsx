import React from 'react';
import { View } from '../types';
import { CodeIcon, SearchIcon, TicketIcon } from './common/Icons';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  const baseClasses = 'flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-300';
  const activeClasses = 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30';
  const inactiveClasses = 'text-text-secondary hover:bg-bg-muted hover:text-text-primary';

  return (
    <li
      onClick={onClick}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </li>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 bg-bg-surface/90 backdrop-blur-lg border-r border-border-color p-4 flex-shrink-0 flex flex-col">
        <div className="flex items-center space-x-3 mb-10 px-2">
            <div className="w-8 h-8 bg-brand-secondary/20 rounded-lg flex items-center justify-center">
                 <svg className="w-5 h-5 text-brand-secondary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z"/>
                </svg>
            </div>
            <span className="text-lg font-semibold text-text-primary">Dev Assistant</span>
        </div>
      <nav>
        <ul className="space-y-2">
          <NavItem
            icon={<CodeIcon />}
            label="Script Generator"
            isActive={activeView === 'script-generator'}
            onClick={() => setActiveView('script-generator')}
          />
          <NavItem
            icon={<SearchIcon />}
            label="Code Analyzer"
            isActive={activeView === 'code-analyzer'}
            onClick={() => setActiveView('code-analyzer')}
          />
          <NavItem
            icon={<TicketIcon />}
            label="Ticket Analyzer"
            isActive={activeView === 'ticket-analyzer'}
            onClick={() => setActiveView('ticket-analyzer')}
          />
        </ul>
      </nav>
      <div className="mt-auto text-xs text-text-secondary/60 px-4 text-center">
        <p>&copy; {new Date().getFullYear()} AI Dev Assistant</p>
        <p>Powered by Gemini</p>
      </div>
    </aside>
  );
};

export default Sidebar;