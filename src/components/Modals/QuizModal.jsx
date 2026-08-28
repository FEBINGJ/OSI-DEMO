import React, { useState } from 'react';
import { X } from 'lucide-react';
import { quizQuestions } from '../../data/osiData';
import './Modals.css';

const QuizModal = ({ onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null); // 'correct' or 'incorrect'

  const handleSelect = (option) => {
    if (selected) return; // prevent changing answer

    setSelected(option);
    const correct = option === quizQuestions[currentQuestion].answer;
    setFeedback(correct ? 'correct' : 'incorrect');
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (currentQuestion + 1 < quizQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelected(null);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const q = quizQuestions[currentQuestion];

  return (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target.className === 'modal-overlay') onClose();
    }}>
      <div className="modal-content glass-panel">
        <div className="modal-header">
          <h2>OSI Protocol Quiz</h2>
          <button className="icon-btn" onClick={onClose}><X size={20}/></button>
        </div>
        
        <div className="modal-body">
          {showResult ? (
            <div className="quiz-result">
              <h3>Quiz Complete!</h3>
              <div className="score">You scored {score} out of {quizQuestions.length}</div>
              <p>{score === quizQuestions.length ? "Network Master!" : "Keep studying the layers!"}</p>
              <button className="btn-primary" onClick={onClose}>Close</button>
            </div>
          ) : (
            <div className="quiz-question">
              <div className="progress">Question {currentQuestion + 1} of {quizQuestions.length}</div>
              <h3>{q.question}</h3>
              <div className="options-grid">
                {q.options.map(opt => (
                  <button 
                    key={opt}
                    className={`option-btn ${selected === opt ? feedback : ''} ${selected && opt === q.answer ? 'correct-answer' : ''}`}
                    onClick={() => handleSelect(opt)}
                    disabled={selected !== null}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizModal;
