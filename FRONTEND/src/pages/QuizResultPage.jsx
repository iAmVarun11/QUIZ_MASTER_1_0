import React from 'react';
import '../styles/QuizResultPage.css';
import { useLocation, useNavigate } from 'react-router-dom';

const QuizResultPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const result = state?.result;
  const quiz = state?.quiz;
  const totalPoints = state?.totalPoints;

  // Dummy data fallback
  const dummyResult = {
    score: 85,
    totalQuestions: 20,
    correctAnswers: 17,
    timeTaken: "15 minutes",
    submittedAt: new Date().toISOString()
  };

  const dummyQuiz = {
    title: "Mathematics Quiz 1",
    subject: "Mathematics",
    description: "Basic algebra and geometry concepts",
    totalPoints: 100
  };

  const displayResult = result || dummyResult;
  const displayQuiz = quiz || dummyQuiz;
  const displayTotalPoints = totalPoints || displayQuiz.totalPoints || 100;

  return (
    <div className="quiz-result-page">
      <h2>Your Results</h2>
      <h3>{displayQuiz.title}</h3>
      <div className="result-details">
        <p>Score: <b>{displayResult.score}</b>{typeof displayTotalPoints === 'number' ? ` / ${displayTotalPoints}` : ''}</p>
        {displayResult.totalQuestions && (
          <p>Questions: <b>{displayResult.correctAnswers || 0} / {displayResult.totalQuestions}</b> correct</p>
        )}
        {displayResult.timeTaken && <p>Time Taken: <b>{displayResult.timeTaken}</b></p>}
        <p>Percentage: <b>{Math.round((displayResult.score / displayTotalPoints) * 100)}%</b></p>
      </div>
      <button onClick={() => navigate('/student/dashboard')}>Back to Dashboard</button>
    </div>
  );
};

export default QuizResultPage;
