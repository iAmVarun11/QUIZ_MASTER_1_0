// src/pages/PublicQuizDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGetPublicQuiz } from '../api/public';
import '../styles/PublicQuizDetailPage.css';

const PublicQuizDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const data = await apiGetPublicQuiz(id);
        if (active) setQuiz(data.quiz);
      } catch (e) {
        if (active) setError(e.message || 'Failed to load quiz');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="public-detail-page"><div className="loading">Loading...</div></div>;
  if (error) return <div className="public-detail-page"><div className="error">{error}</div></div>;
  if (!quiz) return <div className="public-detail-page"><div className="error">Quiz not found</div></div>;

  return (
    <div className="public-detail-page">
      <div className="detail-header">
        <button onClick={() => navigate('/quizzes/public')} className="btn-back">
          ← Back to Quizzes
        </button>
        <div className="header-info">
          <span className="subject-badge">{quiz.subject || 'General'}</span>
          <h1>{quiz.title}</h1>
          {quiz.description && <p className="description">{quiz.description}</p>}
          <div className="quiz-info">
            {quiz.createdBy && <span>By: {quiz.createdBy.name}</span>}
            <span>•</span>
            <span>{quiz.questions?.length || 0} Questions</span>
            {quiz.settings?.timeLimitMinutes > 0 && (
              <>
                <span>•</span>
                <span>{quiz.settings.timeLimitMinutes} minutes</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="questions-preview">
        <h2>Questions Preview</h2>
        {quiz.questions?.map((q, idx) => (
          <div key={q._id || idx} className="question-preview">
            <div className="question-header">
              <span className="question-number">Q{idx + 1}</span>
              <span className="question-points">{q.points || 1} point{q.points !== 1 ? 's' : ''}</span>
            </div>
            <p className="question-text">{q.text}</p>
            <div className="options-list">
              {q.options?.map((opt, oi) => (
                <div key={oi} className="option-preview">
                  <span className="option-label">{String.fromCharCode(65 + oi)}.</span>
                  <span>{opt.text}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="detail-footer">
        <p className="note">This is a preview. To take this quiz, please log in as a student.</p>
      </div>
    </div>
  );
};

export default PublicQuizDetailPage;
