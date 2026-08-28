import React, { useState, useEffect } from 'react';
import { useSimulator } from '../context/SimulatorContext';
import { Activity, Router, Share2 } from 'lucide-react';
import './TransmissionLine.css';

const TransmissionLine = () => {
  const { phase, hasError, showRawBits, showHops } = useSimulator();

  const isTransmitting = phase === 'transmitting';
  const isGlitching = hasError && isTransmitting;

  const [rawStream, setRawStream] = useState("");

  useEffect(() => {
    if (isTransmitting && showRawBits) {
      let interval = setInterval(() => {
        let stream = "";
        for (let i = 0; i < 20; i++) {
          stream += Math.random() > 0.5 ? '1' : '0';
          if (i % 4 === 3) stream += ' ';
        }
        setRawStream(stream);
      }, 200);
      return () => clearInterval(interval);
    }
  }, [isTransmitting, showRawBits]);

  return (
    <div className="transmission-container">
      <div className={`transmission-line ${isTransmitting ? 'active' : ''} ${isGlitching ? 'glitch' : ''}`}>
        <div className="line-core"></div>
        {isTransmitting && !showRawBits && (
          <div className="bits-stream">
            <span>1</span><span>0</span><span>1</span><span>1</span><span>0</span>
            <span>0</span><span>1</span><span>0</span><span>1</span><span>1</span>
          </div>
        )}
        {isTransmitting && showRawBits && (
          <div className="bits-stream dense">
            {rawStream}
          </div>
        )}
        
        {/* Router / Switch Hops Simulation */}
        {showHops && (
          <div className="hops-container">
            <div className="hop-node router" title="Router operates at Layer 3 (Network). Checks IP, rewrites MAC.">
              <Router size={24} />
              <span>Router (L3)</span>
            </div>
            <div className="hop-node switch" title="Switch operates at Layer 2 (Data Link). Uses MAC to forward.">
              <Share2 size={24} />
              <span>Switch (L2)</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="transmission-status">
        {isTransmitting ? (
          <>
            <Activity className={`status-icon ${isGlitching ? 'error-icon' : ''}`} size={24} />
            <span className={isGlitching ? 'error-text' : ''}>
              {isGlitching ? "Packet Loss Detected!" : "Transmitting Bits..."}
            </span>
          </>
        ) : (
          <span className="idle-text">Physical Medium</span>
        )}
      </div>
    </div>
  );
};

export default TransmissionLine;
