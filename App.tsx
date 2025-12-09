import React, { useState } from 'react';
import { ViewName } from './types';
import Home from './views/Home';
import CreateCV from './views/CreateCV';
import Events from './views/Events';
import Companies from './views/Companies';
import ReportAbuse from './views/ReportAbuse';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewName>(ViewName.HOME);

  const renderView = () => {
    switch (currentView) {
      case ViewName.HOME:
        return <Home onNavigate={setCurrentView} />;
      case ViewName.CREATE_CV:
        return <CreateCV onBack={() => setCurrentView(ViewName.HOME)} />;
      case ViewName.EVENTS:
        return <Events onBack={() => setCurrentView(ViewName.HOME)} />;
      case ViewName.COMPANIES:
        return <Companies onBack={() => setCurrentView(ViewName.HOME)} />;
      case ViewName.REPORT_ABUSE:
        return <ReportAbuse onBack={() => setCurrentView(ViewName.HOME)} />;
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="w-full h-screen bg-slate-200 flex justify-center items-center">
      {/* Mobile Frame Simulation Container */}
      <div className="w-full h-full sm:w-[400px] sm:h-[850px] bg-white sm:rounded-[3rem] shadow-2xl overflow-hidden relative border-[8px] border-slate-900">
        {/* Dynamic Notch (Simulation) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-50 sm:block hidden"></div>
        
        {/* Content Area */}
        <div className="w-full h-full overflow-hidden bg-slate-50 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
          {renderView()}
        </div>
      </div>
    </div>
  );
};

export default App;