import React from 'react';
import { useSimulator } from '../context/SimulatorContext';
import { osiLayers } from '../data/osiData';
import { X, Search } from 'lucide-react';
import './PacketVisualizer.css';

const PacketVisualizer = () => {
  const { currentLayer, phase, message, showEncapsulation, setShowEncapsulation, tcpMode } = useSimulator();

  if (!showEncapsulation) return null;

  // Determine how many layers deep the encapsulation should be shown
  // Sender encapsulating: shows headers down to currentLayer
  // Transmitting: shows all 7
  // Receiver decapsulating: shows headers down to currentLayer
  let visibleLayers = [];
  if (phase === 'encapsulating') {
    visibleLayers = osiLayers.filter(l => l.level >= currentLayer);
  } else if (phase === 'decapsulating' || phase === 'error') {
    visibleLayers = osiLayers.filter(l => l.level >= currentLayer);
  } else if (phase === 'transmitting') {
    visibleLayers = [...osiLayers];
  } else {
    // idle or complete
    visibleLayers = [osiLayers[0]]; // just app layer data
  }

  // Sort descending so 7 is outermost... wait, physically 7 is innermost (Data)
  // Layer 7 adds HTTP header to Data.
  // Layer 6 wraps L7.
  // So the outermost box is the lowest visible layer.
  // To draw nested boxes, we map them from lowest to highest.
  const sortedLayers = [...visibleLayers].sort((a, b) => a.level - b.level);

  const renderNestedBoxes = (layersList, index) => {
    if (index >= layersList.length) {
      return (
        <div className="payload-box data">
          <div className="box-title">Data Payload</div>
          <div className="box-content">"{message || 'Hello'}"</div>
        </div>
      );
    }

    const layer = layersList[index];
    
    // Customize header text
    let headerText = layer.headerAdded;
    if (layer.level === 4) {
      headerText = tcpMode ? "TCP Header" : "UDP Header";
    }

    return (
      <div 
        className="payload-box nested"
        style={{ borderColor: layer.colorVar, backgroundColor: `rgba(var(--bg-secondary-rgb), 0.5)` }}
      >
        <div className="box-header" style={{ color: layer.colorVar }}>
          L{layer.level} {layer.name} Header
          <span className="tooltip">{headerText}</span>
        </div>
        <div className="box-body">
          {renderNestedBoxes(layersList, index + 1)}
          {/* Add FCS trailer for layer 2 */}
          {layer.level === 2 && (
            <div className="box-trailer" style={{ color: layer.colorVar }}>FCS Trailer</div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="packet-visualizer-overlay" onClick={(e) => {
      if (e.target.className === 'packet-visualizer-overlay') setShowEncapsulation(false);
    }}>
      <div className="packet-visualizer-modal glass-panel">
        <div className="modal-header">
          <h2><Search size={20}/> Packet Inspector</h2>
          <button className="icon-btn" onClick={() => setShowEncapsulation(false)}>
            <X size={20} />
          </button>
        </div>
        
        <div className="modal-body">
          <p className="helper-text">
            Watch how the data payload is wrapped with headers at each layer. Hover over headers for details.
          </p>
          <div className="nesting-container">
            {sortedLayers.length > 0 ? renderNestedBoxes(sortedLayers, 0) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacketVisualizer;
