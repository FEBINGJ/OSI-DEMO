import React, { createContext, useState, useContext, useRef, useEffect } from 'react';

const SimulatorContext = createContext();

export const SimulatorProvider = ({ children }) => {
  const [message, setMessage] = useState("Hello World");
  // Phase: 'idle', 'encapsulating' (sender), 'transmitting', 'decapsulating' (receiver), 'complete', 'error'
  const [phase, setPhase] = useState("idle"); 
  const [currentLayer, setCurrentLayer] = useState(7); // 7 to 1, then 1 to 7
  
  // Settings / Toggles
  const [speed, setSpeed] = useState(1); // 1 = normal, 2 = fast, 0.5 = slow
  const [eli5Mode, setEli5Mode] = useState(false);
  const [tcpMode, setTcpMode] = useState(true); // true = TCP, false = UDP
  const [theme, setTheme] = useState("dark");
  const [showEncapsulation, setShowEncapsulation] = useState(false);
  
  // New Enhancements Toggles
  const [showRawBits, setShowRawBits] = useState(false);
  const [showHops, setShowHops] = useState(false);
  const [narrateMode, setNarrateMode] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);
  
  // Initialize from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('msg')) setMessage(decodeURIComponent(params.get('msg')));
    if (params.has('eli5')) setEli5Mode(params.get('eli5') === 'true');
    if (params.has('tcp')) setTcpMode(params.get('tcp') === 'true');
    if (params.has('raw')) setShowRawBits(params.get('raw') === 'true');
    if (params.has('hops')) setShowHops(params.get('hops') === 'true');
    if (params.has('narrate')) setNarrateMode(params.get('narrate') === 'true');
    if (params.has('faq')) setShowQuestions(params.get('faq') === 'true');
  }, []);

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (message !== "Hello World") params.set('msg', encodeURIComponent(message));
    if (eli5Mode) params.set('eli5', 'true');
    if (!tcpMode) params.set('tcp', 'false');
    if (showRawBits) params.set('raw', 'true');
    if (showHops) params.set('hops', 'true');
    if (narrateMode) params.set('narrate', 'true');
    if (showQuestions) params.set('faq', 'true');
    
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [message, eli5Mode, tcpMode, showRawBits, showHops, narrateMode, showQuestions]);

  // Error Simulation
  const [hasError, setHasError] = useState(false);
  const [errorLayer, setErrorLayer] = useState(null); // which layer caught the error

  const timerRef = useRef(null);

  const startSimulation = () => {
    if (!message.trim()) return;
    setPhase("encapsulating");
    setCurrentLayer(7);
    setHasError(false);
    setErrorLayer(null);
    
    runStep(7, "encapsulating");
  };

  const simulateError = () => {
    // Inject a random error during transmission
    setHasError(true);
    // Usually Data Link (2) catches corrupted bits, or Transport (4) catches lost packets
    setErrorLayer(Math.random() > 0.5 ? 2 : 4);
  };

  const runStep = (layer, currentPhase) => {
    timerRef.current = setTimeout(() => {
      if (currentPhase === "encapsulating") {
        if (layer > 1) {
          setCurrentLayer(layer - 1);
          runStep(layer - 1, "encapsulating");
        } else {
          setPhase("transmitting");
          runStep(1, "transmitting");
        }
      } else if (currentPhase === "transmitting") {
        setPhase("decapsulating");
        setCurrentLayer(1);
        
        // Handle Error simulation
        if (hasError) {
          // If error is set, we will stop at the error layer
          runStep(1, "decapsulating");
        } else {
          runStep(1, "decapsulating");
        }
      } else if (currentPhase === "decapsulating") {
        if (hasError && layer === errorLayer) {
           setPhase("error");
           // Halt simulation
           return;
        }

        if (layer < 7) {
          setCurrentLayer(layer + 1);
          runStep(layer + 1, "decapsulating");
        } else {
          setPhase("complete");
        }
      }
    }, 1500 / speed); // base delay 1.5s
  };

  const resetSimulation = () => {
    clearTimeout(timerRef.current);
    setPhase("idle");
    setCurrentLayer(7);
    setHasError(false);
    setErrorLayer(null);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const value = {
    message, setMessage,
    phase,
    currentLayer,
    speed, setSpeed,
    eli5Mode, setEli5Mode,
    tcpMode, setTcpMode,
    theme, toggleTheme,
    showEncapsulation, setShowEncapsulation,
    showRawBits, setShowRawBits,
    showHops, setShowHops,
    narrateMode, setNarrateMode,
    showQuestions, setShowQuestions,
    hasError, errorLayer, simulateError,
    startSimulation, resetSimulation
  };

  return (
    <SimulatorContext.Provider value={value}>
      {children}
    </SimulatorContext.Provider>
  );
};

export const useSimulator = () => useContext(SimulatorContext);
