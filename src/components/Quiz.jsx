import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { questions } from '../data/questions';
import { dares } from '../data/dares';
import CutePopup from './CutePopup';
import AngryPopup from './AngryPopup';

const Quiz = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [showCorrectPopup, setShowCorrectPopup] = useState(false);
    const [showAngryPopup, setShowAngryPopup] = useState(false);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [dare, setDare] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (isFinished && score < questions.length) {
            const randomDare = dares[Math.floor(Math.random() * dares.length)];
            setDare(randomDare);
        }
    }, [isFinished, score]);

    // Auto-focus input on question change
    useEffect(() => {
        if (!isFinished && inputRef.current) {
            inputRef.current.focus();
        }
    }, [currentQuestionIndex, isFinished, showCorrectPopup, showAngryPopup]);

    // Helper to get current question
    const currentQuestion = questions[currentQuestionIndex];

    const handleOptionClick = (selectedOption) => {
        // Prevent multiple clicks during animation
        if (showCorrectPopup || showAngryPopup) return;

        if (selectedOption === currentQuestion.answer) {
            setScore(score + 1);
            setShowCorrectPopup(true);

            setTimeout(() => {
                setShowCorrectPopup(false);
                if (currentQuestionIndex < questions.length - 1) {
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                } else {
                    setIsFinished(true);
                }
            }, 1500);
        } else {
            // Show Angry Popup
            setShowAngryPopup(true);

            setTimeout(() => {
                setShowAngryPopup(false);
                if (currentQuestionIndex < questions.length - 1) {
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                } else {
                    setIsFinished(true);
                }
            }, 2000);
        }
    };

    const handleAnswerSubmit = (e) => {
        e.preventDefault();

        // Prevent multiple submissions during animation
        if (showCorrectPopup || showAngryPopup || !userAnswer.trim()) return;

        const normalizedUserAnswer = userAnswer.trim().toLowerCase();
        const normalizedCorrectAnswer = currentQuestion.answer.toLowerCase();

        if (normalizedUserAnswer === normalizedCorrectAnswer) {
            setScore(score + 1);
            setShowCorrectPopup(true);

            setTimeout(() => {
                setShowCorrectPopup(false);
                setUserAnswer(''); // Clear input
                if (currentQuestionIndex < questions.length - 1) {
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                } else {
                    setIsFinished(true);
                }
            }, 1500);
        } else {
            // Show Angry Popup
            setShowAngryPopup(true);

            setTimeout(() => {
                setShowAngryPopup(false);
                setUserAnswer('');
                if (currentQuestionIndex < questions.length - 1) {
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                } else {
                    setIsFinished(true);
                }
            }, 2000);
        }
    };

    const handleRestart = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setIsFinished(false);
        setDare('');
        setUserAnswer('');
    };

    if (isFinished) {
        const isPerfectScore = score === questions.length;
        return (
            <div className={`quiz-container score-card ${!isPerfectScore ? 'punishment-mode' : ''}`}>
                <h2>{isPerfectScore ? "Perfect Score! 💖" : "Quiz Failed! 😈"}</h2>
                <p className="score-text">Your Score: {score} / {questions.length}</p>

                {!isPerfectScore && (
                    <div className="dare-section">
                        <h3>☠️ PUNISHMENT DARE ☠️</h3>
                        <p className="dare-text">{dare}</p>
                    </div>
                )}

                {isPerfectScore && (
                    <div className="romantic-message">
                        <h3>My Dearest ❤️</h3>
                        <p>You got every single one right!</p>
                        <p>You are as smart as you are beautiful.</p>
                        <p>I love you so much! �😘</p>
                    </div>
                )}

                <button className="restart-btn" onClick={handleRestart}>Restart Quiz</button>
            </div>
        );
    }

    return (
        <div className="quiz-container">
            {showCorrectPopup && createPortal(<CutePopup />, document.body)}
            {showAngryPopup && createPortal(<AngryPopup />, document.body)}

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                ></div>
            </div>

            <div className="question-section">
                <h2 className="question-count">
                    Question {currentQuestionIndex + 1}/{questions.length}
                </h2>
                <h3 className="question-text">{currentQuestion.question}</h3>
            </div>

            {currentQuestion.options ? (
                <div className="options-section">
                    {currentQuestion.options.map((option, index) => (
                        <button
                            key={index}
                            className="option-btn"
                            onClick={() => handleOptionClick(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            ) : (
                <div className="input-section">
                    <form onSubmit={handleAnswerSubmit}>
                        <input
                            ref={inputRef}
                            type="text"
                            className="quiz-input"
                            placeholder="Type your answer..."
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" className="submit-btn">Submit Answer</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Quiz;
