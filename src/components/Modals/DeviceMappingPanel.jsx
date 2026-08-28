import React, { useState } from 'react';
import { X, Server, Wifi, Activity, Share2, Router, Shield, LayoutGrid } from 'lucide-react';
import './Modals.css';

const devicesData = [
  {
    layer: 7, name: "Application",
    devices: ["L7 Firewalls", "Load Balancers (L7)", "Web Application Firewalls (WAF)"],
    icon: <LayoutGrid size={18}/>
  },
  {
    layer: 6, name: "Presentation",
    devices: ["Encryption Devices", "SSL/TLS Accelerators"],
    icon: <Shield size={18}/>
  },
  {
    layer: 5, name: "Session",
    devices: ["Session Border Controllers (SBC)", "RPC Gateways"],
    icon: <Activity size={18}/>
  },
  {
    layer: 4, name: "Transport",
    devices: ["L4 Firewalls", "Load Balancers (L4)", "Gateways"],
    icon: <Server size={18}/>
  },
  {
    layer: 3, name: "Network",
    devices: ["Routers", "Layer-3 Switches"],
    icon: <Router size={18}/>
  },
  {
    layer: 2, name: "Data Link",
    devices: ["Switches", "Bridges", "Wireless Access Points", "NICs (MAC)"],
    icon: <Share2 size={18}/>
  },
  {
    layer: 1, name: "Physical",
    devices: ["Hubs", "Cables", "Repeaters", "NICs (PHY)"],
    icon: <Wifi size={18}/>
  }
];

const DeviceMappingPanel = ({ onClose }) => {
  const [activeLayer, setActiveLayer] = useState(null);

  return (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target.className === 'modal-overlay') onClose();
    }}>
      <div className="modal-content glass-panel large">
        <div className="modal-header">
          <h2>Which devices work at which layer?</h2>
          <button className="icon-btn" onClick={onClose}><X size={20}/></button>
        </div>
        
        <div className="modal-body device-mapping-body">
          <p className="helper-text">Click a device group to highlight its operating layer.</p>
          
          <div className="device-mapping-grid">
            {devicesData.map((d) => (
              <div 
                key={d.layer}
                className={`device-row ${activeLayer === d.layer ? 'active' : ''}`}
                onMouseEnter={() => setActiveLayer(d.layer)}
                onMouseLeave={() => setActiveLayer(null)}
                style={{'--highlight-color': `var(--layer-${d.layer})`}}
              >
                <div className="layer-info">
                  <div className="layer-badge">L{d.layer}</div>
                  <h4>{d.name}</h4>
                </div>
                <div className="devices-list">
                  {d.icon}
                  {d.devices.map((dev, i) => (
                    <span key={i} className="device-chip">{dev}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceMappingPanel;
