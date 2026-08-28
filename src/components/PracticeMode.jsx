import React, { useState, useEffect } from 'react';
import { ArrowLeft, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { osiLayers } from '../data/osiData';
import './PracticeMode.css';

const PracticeMode = ({ onBack }) => {
  const [layers, setLayers] = useState([]);
  const [slots, setSlots] = useState([]);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Initialize game
  const initGame = () => {
    // Shuffle layers for the draggables
    const shuffled = [...osiLayers].sort(() => Math.random() - 0.5);
    setLayers(shuffled);

    // Empty slots for dropping (1 to 7)
    const emptySlots = [7, 6, 5, 4, 3, 2, 1].map(level => ({
      level,
      layer: null,
      isCorrect: null
    }));
    setSlots(emptySlots);
    setScore(0);
    setIsComplete(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleDragStart = (e, layer) => {
    e.dataTransfer.setData('layerObj', JSON.stringify(layer));
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // allow drop
  };

  const handleDrop = (e, targetSlotIndex) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('layerObj');
    if (!data) return;
    
    const draggedLayer = JSON.parse(data);
    const targetSlot = slots[targetSlotIndex];

    // Check if correct
    const isCorrect = draggedLayer.level === targetSlot.level;

    if (isCorrect) {
      const newSlots = [...slots];
      newSlots[targetSlotIndex].layer = draggedLayer;
      newSlots[targetSlotIndex].isCorrect = true;
      setSlots(newSlots);

      // Remove from draggables
      setLayers(layers.filter(l => l.level !== draggedLayer.level));

      // Update score
      const newScore = score + 1;
      setScore(newScore);
      if (newScore === 7) {
        setIsComplete(true);
      }
    } else {
      // Incorrect feedback could be added here, for now just ignore or show brief error
      const newSlots = [...slots];
      newSlots[targetSlotIndex].isCorrect = false;
      setSlots(newSlots);
      setTimeout(() => {
        const resetSlots = [...slots];
        resetSlots[targetSlotIndex].isCorrect = null;
        setSlots(resetSlots);
      }, 1000);
    }
  };

  return (
    <div className="practice-container">
      <header className="practice-header glass-panel">
        <button className="icon-btn" onClick={onBack}>
          <ArrowLeft size={24} /> Back
        </button>
        <h1>Practice Mode: Drag & Drop</h1>
        <div className="score-display">Score: {score} / 7</div>
      </header>

      {isComplete ? (
        <div className="completion-card glass-panel">
          <CheckCircle size={64} color="#10b981" />
          <h2>Great Job!</h2>
          <p>You successfully mapped all 7 layers of the OSI model.</p>
          <button className="btn-primary" onClick={initGame}>
            <RefreshCw size={20} /> Play Again
          </button>
        </div>
      ) : (
        <div className="game-board">
          {/* Draggable Items */}
          <div className="draggables-panel glass-panel">
            <h3>Layers Bank</h3>
            <p className="helper-text">Drag these to the correct level.</p>
            <div className="draggables-list">
              {layers.map(layer => (
                <div 
                  key={layer.level}
                  className="draggable-item"
                  draggable
                  onDragStart={(e) => handleDragStart(e, layer)}
                  style={{'--layer-color': layer.colorVar}}
                >
                  {layer.name}
                </div>
              ))}
            </div>
          </div>

          {/* Drop Targets */}
          <div className="drop-targets glass-panel">
            <h3>OSI Model Stack</h3>
            <div className="slots-list">
              {slots.map((slot, index) => (
                <div 
                  key={slot.level}
                  className={`drop-slot ${slot.isCorrect === false ? 'incorrect' : ''} ${slot.isCorrect === true ? 'correct' : ''}`}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                >
                  <div className="slot-number">Layer {slot.level}</div>
                  <div className="slot-content">
                    {slot.layer ? (
                      <div className="placed-layer" style={{background: slot.layer.colorVar}}>
                        {slot.layer.name} <CheckCircle size={16} />
                      </div>
                    ) : (
                      <span className="placeholder-text">Drop layer here...</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PracticeMode;
