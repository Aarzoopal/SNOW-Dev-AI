import React, { useState } from 'react';
import { View } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ScriptGenerator from './components/ScriptGenerator';
import CodeAnalyzer from './components/CodeAnalyzer';
import TicketAnalyzer from './components/TicketAnalyzer';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('script-generator');

  const renderActiveView = () => {
    switch (activeView) {
      case 'script-generator':
        return <ScriptGenerator />;
      case 'code-analyzer':
        return <CodeAnalyzer />;
      case 'ticket-analyzer':
        return <TicketAnalyzer />;
      default:
        return <ScriptGenerator />;
    }
  };

  return (
    <div className="flex h-screen w-screen font-sans overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
};

export default App;