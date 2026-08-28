import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import './Modals.css';

const CompareModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target.className === 'modal-overlay') onClose();
    }}>
      <div className="modal-content glass-panel large">
        <div className="modal-header">
          <h2>OSI vs TCP/IP Model Comparison</h2>
          <button className="icon-btn" onClick={onClose}><X size={20}/></button>
        </div>
        
        <div className="modal-body compare-body">
          <div className="compare-grid">
            <div className="model-column osi-model">
              <h3>OSI Model (7 Layers)</h3>
              <div className="layer-box layer-7">7. Application</div>
              <div className="layer-box layer-6">6. Presentation</div>
              <div className="layer-box layer-5">5. Session</div>
              <div className="layer-box layer-4">4. Transport</div>
              <div className="layer-box layer-3">3. Network</div>
              <div className="layer-box layer-2">2. Data Link</div>
              <div className="layer-box layer-1">1. Physical</div>
            </div>
            
            <div className="mapping-column">
              <div className="mapping-arrow top"><ArrowRight /></div>
              <div className="mapping-arrow mid"><ArrowRight /></div>
              <div className="mapping-arrow bottom"><ArrowRight /></div>
            </div>

            <div className="model-column tcp-model">
              <h3>TCP/IP Model (4 Layers)</h3>
              <div className="layer-box tcp-app">Application<br/><small>(Combines OSI 5, 6, 7)</small></div>
              <div className="layer-box tcp-trans">Transport</div>
              <div className="layer-box tcp-net">Internet</div>
              <div className="layer-box tcp-link">Network Access<br/><small>(Combines OSI 1, 2)</small></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompareModal;
