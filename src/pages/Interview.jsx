import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AvatarScene } from '../components/AvatarScene';
import '../App.css';

const QUESTIONS = [
  "Tell me about a challenging project you've worked on recently.",
  "How do you handle disagreements with a team member?",
  "Describe a time you had to learn a new technology quickly.",
  "What is your approach to testing and quality assurance?",
  "Where do you see yourself in 5 years?"
];

export function Interview() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(''));
  const [animation, setAnimation] = useState('welcome');
  const [isTyping, setIsTyping] = useState(false);

  // Avatar Animation Logic:
  // - On page load -> play "welcome"
  // - After welcome -> switch to "idle"
  // - When question is visible -> "idle"
  // - When user is typing:
  //   - Q1 -> wait
  //   - Q2 -> armFold
  //   - Q3 -> wait
  //   - Q4 -> agree
  //   - Q5 (Index 4) -> wait (default logic for typing if not specified?)
  //   Wait, prompt says: "Q1 -> wait, Q2 -> armFold, Q3 -> wait, Q4 -> agree". What about Q5?
  //   Let's assume Q5 is "wait" or maybe "agree" again. I'll use "wait" as default.
  // - On submit -> clap
  // - After clap -> navigate to completed page

  const handleAnimationEnd = () => {
    if (animation === 'welcome') {
      setAnimation('idle');
    }
    if (animation === 'clap') {
      navigate('/completed');
    }
  };

  const handleTyping = (e) => {
    const text = e.target.value;
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = text;
    setAnswers(newAnswers);

    if (!isTyping) {
      setIsTyping(true);
      // Trigger typing animation based on question index
      // Indices are 0-based. Q1 is index 0.
      let typingAnim = 'idle';
      switch (currentQuestionIndex) {
        case 0: typingAnim = 'wait'; break;
        case 1: typingAnim = 'armFold'; break;
        case 2: typingAnim = 'wait'; break;
        case 3: typingAnim = 'agree'; break;
        case 4: typingAnim = 'wait'; break; // Assuming wait for last question
        default: typingAnim = 'idle';
      }
      setAnimation(typingAnim);
    }

    // Debounce returning to idle if user stops typing?
    // Prompt: "When user is typing -> [Specific Animation]".
    // "When question is visible -> idle".
    // If user stops typing but hasn't submitted/changed question, should it go back to idle?
    // "When question is visible -> idle" implies the default state.
    // I'll implement a debounce to return to idle after typing stops.
  };

  // Debounce logic to return to idle
  useEffect(() => {
    if (isTyping) {
      const timer = setTimeout(() => {
        setIsTyping(false);
        setAnimation('idle');
      }, 1500); // 1.5s after stop typing
      return () => clearTimeout(timer);
    }
  }, [isTyping, answers]);
  // Dependency on answers ensures timer resets on every keystroke

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnimation('idle');
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setAnimation('idle');
    }
  };

  const handleSubmit = () => {
    setAnimation('clap');
    // Save answers if needed, but for now just navigate
    localStorage.setItem('interviewAnswers', JSON.stringify(answers));
  };

  return (
    <div className="interview-page">
      <div className="avatar-section">
        <AvatarScene animation={animation} onAnimationEnd={handleAnimationEnd} />
      </div>
      <div className="ui-section">
        <div className="question-container">
          <h3>Question {currentQuestionIndex + 1} of {QUESTIONS.length}</h3>
          <p className="question-text">{QUESTIONS[currentQuestionIndex]}</p>

          <textarea
            value={answers[currentQuestionIndex]}
            onChange={handleTyping}
            placeholder="Type your answer here..."
            rows={8}
          />

          <div className="controls">
            <button onClick={handlePrevious} disabled={currentQuestionIndex === 0} className="secondary-button">
              Previous
            </button>

            {currentQuestionIndex < QUESTIONS.length - 1 ? (
              <button onClick={handleNext} className="primary-button">
                Next
              </button>
            ) : (
              <button onClick={handleSubmit} className="submit-button">
                Submit Interview
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
