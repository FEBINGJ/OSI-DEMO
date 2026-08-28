import React, { useState, useEffect } from 'react';
import { SimulatorProvider } from './context/SimulatorContext';
import HeaderControls from './components/HeaderControls';
import DeviceStack from './components/DeviceStack';
import TransmissionLine from './components/TransmissionLine';
import PacketVisualizer from './components/PacketVisualizer';
import QuizModal from './components/Modals/QuizModal';
import CompareModal from './components/Modals/CompareModal';
import DeviceMappingPanel from './components/Modals/DeviceMappingPanel';
import WelcomePage from './components/WelcomePage';
import PracticeMode from './components/PracticeMode';
import CheatSheet from './components/CheatSheet';

const SimulatorApp = ({ onBack }) => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [showDeviceMapping, setShowDeviceMapping] = useState(false);

  return (
    <div className="app-container">
      <HeaderControls 
        onOpenQuiz={() => setShowQuiz(true)} 
        onOpenCompare={() => setShowCompare(true)}
        onOpenDeviceMapping={() => setShowDeviceMapping(true)}
        onBack={onBack}
      />
      
      <main className="main-content">
        <DeviceStack isSender={true} />
        <TransmissionLine />
        <DeviceStack isSender={false} />
      </main>

      <PacketVisualizer />

      {showQuiz && <QuizModal onClose={() => setShowQuiz(false)} />}
      {showCompare && <CompareModal onClose={() => setShowCompare(false)} />}
      {showDeviceMapping && <DeviceMappingPanel onClose={() => setShowDeviceMapping(false)} />}
    </div>
  );
};

function App() {
  const [view, setView] = useState('welcome'); // 'welcome', 'simulator', 'practice'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    // If URL has state, jump straight to simulator
    if (window.location.search.includes('msg=')) {
      setView('simulator');
    }
  }, []);

  return (
    <SimulatorProvider>
      {view === 'welcome' && (
        <WelcomePage 
          onStart={() => setView('simulator')} 
          onPractice={() => setView('practice')} 
        />
      )}
      
      {view === 'simulator' && (
        <SimulatorApp onBack={() => setView('welcome')} />
      )}

      {view === 'practice' && (
        <PracticeMode onBack={() => setView('welcome')} />
      )}
      
      {/* Hidden by CSS unless printing */}
      <CheatSheet />
    </SimulatorProvider>
  );
}

export default App;
