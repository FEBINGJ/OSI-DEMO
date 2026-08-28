import React from 'react';
import { Layers, Play, Network, BookOpen } from 'lucide-react';
import './WelcomePage.css';

const WelcomePage = ({ onStart, onPractice }) => {
  return (
    <div className="welcome-container">
      <div className="welcome-card glass-panel">
        <div className="welcome-icon">
          <Layers size={64} color="var(--layer-7)" />
          <Network size={64} color="var(--layer-1)" className="network-icon" />
        </div>
        
        <h1 className="welcome-title">OSI Model Simulator</h1>
        <p className="welcome-subtitle">
          An interactive journey through the 7 layers of networking.
          Watch how data is encapsulated, transmitted, and decapsulated 
          from one device to another.
        </p>
        
        <div className="welcome-features">
          <div className="feature">
            <span className="dot" style={{background: 'var(--layer-7)'}}></span>
            Visual Encapsulation
          </div>
          <div className="feature">
            <span className="dot" style={{background: 'var(--layer-4)'}}></span>
            TCP vs UDP
          </div>
          <div className="feature">
            <span className="dot" style={{background: 'var(--layer-3)'}}></span>
            Packet Loss & Errors
          </div>
          <div className="feature">
            <span className="dot" style={{background: 'var(--layer-1)'}}></span>
            Real-world Analogies
          </div>
        </div>

        <div className="welcome-actions">
          <button className="btn-primary start-btn" onClick={onStart}>
            <Play size={20} /> Start Simulation
          </button>
          <button className="btn-secondary practice-btn" onClick={onPractice}>
            <BookOpen size={20} /> Practice Mode
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
