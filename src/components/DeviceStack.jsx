import React from 'react';
import LayerCard from './LayerCard';
import { osiLayers } from '../data/osiData';
import { useSimulator } from '../context/SimulatorContext';
import { Monitor, Server, ArrowDown, ArrowUp } from 'lucide-react';
import './DeviceStack.css';

const DeviceStack = ({ isSender }) => {
  const { phase, currentLayer, hasError, errorLayer } = useSimulator();
  
  // Sender shows encapsulating (down arrow), Receiver shows decapsulating (up arrow)
  const isEncapsulating = isSender && phase === 'encapsulating';
  const isDecapsulating = !isSender && (phase === 'decapsulating' || phase === 'error');
  
  return (
    <div className={`device-stack ${isSender ? 'sender' : 'receiver'}`}>
      <div className="device-header">
        {isSender ? <Monitor size={32} /> : <Server size={32} />}
        <h2>{isSender ? "Sender (Client)" : "Receiver (Server)"}</h2>
      </div>
      
      <div className="stack-container">
        {/* Draw an indicator arrow if this stack is currently active */}
        {isEncapsulating && (
          <div className="flow-indicator encapsulating">
            <ArrowDown className="flow-arrow" />
            <span>Encapsulating</span>
          </div>
        )}
        
        {isDecapsulating && (
          <div className="flow-indicator decapsulating">
            <ArrowUp className="flow-arrow" />
            <span>Decapsulating</span>
          </div>
        )}
        
        {/* For Sender, we go 7 -> 1, but visually it's always 7 on top. We just map in order. */}
        {osiLayers.map(layer => (
          <LayerCard 
            key={layer.level} 
            layer={layer} 
            isSender={isSender} 
          />
        ))}
      </div>
    </div>
  );
};

export default DeviceStack;
