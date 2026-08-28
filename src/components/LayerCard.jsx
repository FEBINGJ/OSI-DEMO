import React, { useState } from 'react';
import { useSimulator } from '../context/SimulatorContext';
import { ChevronDown, ChevronUp, AlertCircle, HelpCircle } from 'lucide-react';
import './LayerCard.css';

const LayerCard = ({ layer, isSender }) => {
  const { 
    currentLayer, phase, eli5Mode, tcpMode, hasError, errorLayer,
    narrateMode, showQuestions
  } = useSimulator();
  
  const [expanded, setExpanded] = useState(false);

  // Determine if this layer is active based on the current simulation phase
  const isActive = (phase === 'encapsulating' && isSender && currentLayer === layer.level) || 
                   (phase === 'decapsulating' && !isSender && currentLayer === layer.level) ||
                   (phase === 'error' && !isSender && currentLayer === layer.level);

  // If there's an error on this layer during decapsulation
  const isErrorState = hasError && !isSender && layer.level === errorLayer && phase === 'error';

  // Customize description based on protocol toggle (TCP vs UDP)
  const protocols = [...layer.protocols];
  if (layer.level === 4) {
    if (tcpMode) {
      protocols.splice(protocols.indexOf('UDP'), 1);
    } else {
      protocols.splice(protocols.indexOf('TCP'), 1);
    }
  }

  const hexColor = getComputedStyle(document.documentElement).getPropertyValue(layer.colorVar.replace('var(', '').replace(')', '')).trim() || '#ffffff';
  
  // Convert hex to rgb for glow effect
  let r = 0, g = 0, b = 0;
  if (hexColor.startsWith('#')) {
    const hex = hexColor.replace('#', '');
    r = parseInt(hex.substring(0, 2), 16);
    g = parseInt(hex.substring(2, 4), 16);
    b = parseInt(hex.substring(4, 6), 16);
  }

  return (
    <div 
      className={`layer-card glass-panel ${isActive ? 'active' : ''} ${isErrorState ? 'error' : ''}`}
      style={{
        '--layer-color': layer.colorVar,
        '--active-color-rgb': `${r}, ${g}, ${b}`
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {narrateMode && isActive && (
        <div className="narration-bubble" style={{borderColor: layer.colorVar}}>
          {layer.narration}
        </div>
      )}

      <div className="layer-header">
        <div className="layer-number">{layer.level}</div>
        <div className="layer-title">
          <h3>{layer.name}</h3>
          <div className="badges">
            <span className="pdu-badge">{layer.pdu}</span>
            {isActive && layer.level === 3 && (
              <span className="address-badge ip-badge" title="IP = Logical/routing address, changes across networks">IP</span>
            )}
            {isActive && layer.level === 2 && (
              <span className="address-badge mac-badge" title="MAC = Physical/hardware address, unique to the NIC, changes per hop">MAC</span>
            )}
          </div>
        </div>
        {isErrorState && <AlertCircle className="error-icon" size={24} color="#e11d48" />}
        {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>
      
      {expanded && (
        <div className="layer-details">
          {!narrateMode && (
            <div className="detail-section">
              <strong>{eli5Mode ? "Analogy:" : "Description:"}</strong>
              <p>{eli5Mode ? layer.eli5 : layer.description}</p>
            </div>
          )}
          
          <div className="detail-section protocols">
            <strong>Protocols:</strong>
            <div className="protocol-tags">
              {protocols.map(p => <span key={p} className="tag">{p}</span>)}
            </div>
          </div>
          
          <div className="detail-section action">
            <strong>{isSender ? "Sender Action:" : "Receiver Action:"}</strong>
            <p>{isSender ? layer.actionSender : layer.actionReceiver}</p>
          </div>
          
          {/* Header Inspector */}
          {layer.headerFields && layer.headerFields.length > 0 && (
            <div className="detail-section header-inspector">
              <strong>Header Fields Inspector:</strong>
              <table className="header-table">
                <tbody>
                  {layer.headerFields.map((hf, i) => (
                    <tr key={i}>
                      <td>{hf.field}</td>
                      <td><code>{hf.value}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Default view if Inspector not prioritized */}
          {(!layer.headerFields || layer.headerFields.length === 0) && (
            <div className="detail-section highlight">
              <strong>Header {isSender ? "Added" : "Stripped"}:</strong>
              <code>{layer.headerAdded}</code>
            </div>
          )}

          {/* FAQ / Interview Questions Overlay */}
          {showQuestions && layer.interviewQuestions && (
            <div className="detail-section faq-section">
              <strong><HelpCircle size={14} className="inline-icon" /> Interview Prep:</strong>
              <div className="faq-list">
                {layer.interviewQuestions.map((iq, i) => (
                  <div key={i} className="faq-item">
                    <div className="faq-q">Q: {iq.q}</div>
                    <div className="faq-a">A: {iq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LayerCard;
