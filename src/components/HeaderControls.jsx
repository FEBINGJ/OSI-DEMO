import React from 'react';
import { useSimulator } from '../context/SimulatorContext';
import { Moon, Sun, FastForward, Play, RotateCcw, AlertTriangle, Layers, BookOpen, Baby, ArrowLeft, Binary, Route, Mic, HelpCircle } from 'lucide-react';
import './HeaderControls.css';

const HeaderControls = ({ onOpenQuiz, onOpenCompare, onOpenDeviceMapping, onBack }) => {
  const { 
    speed, setSpeed, 
    eli5Mode, setEli5Mode, 
    tcpMode, setTcpMode, 
    theme, toggleTheme, 
    showEncapsulation, setShowEncapsulation,
    showRawBits, setShowRawBits,
    showHops, setShowHops,
    narrateMode, setNarrateMode,
    showQuestions, setShowQuestions,
    simulateError,
    startSimulation, resetSimulation,
    phase, hasError,
    message, setMessage
  } = useSimulator();

  return (
    <header className="header-controls glass-panel">
      <div className="header-top">
        <div className="logo">
          {onBack && (
            <button className="icon-btn back-btn" onClick={onBack} title="Back to Welcome">
              <ArrowLeft size={20} />
            </button>
          )}
          <Layers className="icon-logo" />
          <h1>OSI Simulator</h1>
        </div>
        
        <div className="main-actions">
          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={phase !== 'idle' && phase !== 'complete'}
            placeholder="Enter message to send..."
            className="message-input"
          />
          {phase === 'idle' || phase === 'complete' || phase === 'error' ? (
            <button className="btn-primary" onClick={startSimulation} disabled={!message.trim()}>
              <Play size={18} /> Send
            </button>
          ) : (
            <button className="btn-secondary" onClick={resetSimulation}>
              <RotateCcw size={18} /> Reset
            </button>
          )}
        </div>
        
        <div className="theme-toggle">
          <button onClick={toggleTheme} className="icon-btn" title="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      <div className="header-bottom">
        <div className="control-group">
          <label>
            <FastForward size={16} /> Speed: {speed}x
          </label>
          <input 
            type="range" 
            min="0.5" max="3" step="0.5" 
            value={speed} 
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
          />
        </div>

        <div className="control-group toggles flex-wrap">
          <button 
            className={`toggle-btn ${eli5Mode ? 'active' : ''}`}
            onClick={() => setEli5Mode(!eli5Mode)}
            title="Explain Like I'm 12"
          >
            <Baby size={16} /> ELI5 Mode
          </button>
          <button 
            className={`toggle-btn ${narrateMode ? 'active' : ''}`}
            onClick={() => setNarrateMode(!narrateMode)}
            title="You are the packet narration"
          >
            <Mic size={16} /> Narrate
          </button>
          <button 
            className={`toggle-btn ${showEncapsulation ? 'active' : ''}`}
            onClick={() => setShowEncapsulation(!showEncapsulation)}
            title="Show Encapsulation View"
          >
            <Layers size={16} /> Encapsulation
          </button>
          <button 
            className={`toggle-btn ${showRawBits ? 'active' : ''}`}
            onClick={() => setShowRawBits(!showRawBits)}
            title="Show Raw Bits (L1)"
          >
            <Binary size={16} /> Raw Bits
          </button>
          <button 
            className={`toggle-btn ${showHops ? 'active' : ''}`}
            onClick={() => setShowHops(!showHops)}
            title="Show Router/Switch Hops"
          >
            <Route size={16} /> Network Hops
          </button>
          <button 
            className={`toggle-btn ${showQuestions ? 'active' : ''}`}
            onClick={() => setShowQuestions(!showQuestions)}
            title="Show Interview Questions"
          >
            <HelpCircle size={16} /> FAQs
          </button>
          <button 
            className={`toggle-btn ${tcpMode ? 'active' : ''}`}
            onClick={() => setTcpMode(!tcpMode)}
            title="Toggle Protocol"
          >
            {tcpMode ? 'TCP (Reliable)' : 'UDP (Fast)'}
          </button>
        </div>

        <div className="control-group actions">
          <button 
            className="btn-danger" 
            onClick={simulateError}
            disabled={phase !== 'encapsulating' && phase !== 'transmitting'}
            title="Simulate a dropped packet or corrupted bit"
          >
            <AlertTriangle size={16} /> Simulate Error
          </button>
          <button className="btn-info" onClick={onOpenCompare}>
            Compare TCP/IP
          </button>
          <button className="btn-info" onClick={onOpenQuiz}>
            <BookOpen size={16} /> Quiz
          </button>
          <button className="btn-info" onClick={onOpenDeviceMapping} title="Which devices work at which layer?">
            Devices List
          </button>
          <button className="btn-info" onClick={() => window.print()} title="Print or save as PDF">
            Cheat Sheet
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderControls;
