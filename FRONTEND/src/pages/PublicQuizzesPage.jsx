// src/pages/PublicQuizzesPage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiListPublicQuizzes } from '../api/public';
import '../styles/PublicQuizzesPage.css';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Geography', 'Computer Science'];

const PublicQuizzesPage = () => {
  const [subject, setSubject] = useState('');
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const data = await apiListPublicQuizzes(subject || undefined);
        if (active) setQuizzes(data.quizzes || []);
      } catch (e) {
        if (active) setError(e.message || 'Failed to load quizzes');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [subject]);

  return (
    <div className="public-quizzes-page">
      <div className="public-header">
        <div className="header-content">
          <h1>Browse Public Quizzes</h1>
          <p>Explore quizzes shared by teachers from various subjects</p>
        </div>
      </div>

      <div className="public-container">
        <div className="filter-section">
          <label>Filter by subject:</label>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">All Subjects</option>
            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {loading && <div className="loading">Loading quizzes...</div>}
        {error && <div className="error">{error}</div>}

        {!loading && !error && quizzes.length === 0 && (
          <div className="no-quizzes">
            <p>No public quizzes available yet.</p>
          </div>
        )}

        <div className="quiz-grid">
          {quizzes.map(quiz => (
            <div className="quiz-card" key={quiz._id}>
              <div className="quiz-subject">{quiz.subject || 'General'}</div>
              <h3 className="quiz-title">{quiz.title}</h3>
              <p className="quiz-description">
                {quiz.description || 'No description provided'}
              </p>
              <div className="quiz-meta">
                <div className="meta-item">
                  <span className="icon">📝</span>
                  <span>{quiz.questions?.length || 0} Questions</span>
                </div>
                {quiz.createdBy && (
                  <div className="meta-item">
                    <span className="icon">👤</span>
                    <span>{quiz.createdBy.name}</span>
                  </div>
                )}
              </div>
              <div className="quiz-footer">
                <span className="quiz-date">
                  {quiz.createdAt ? new Date(quiz.createdAt).toLocaleDateString() : ''}
                </span>
                <Link to={`/quizzes/public/${quiz._id}`} className="btn-view">
                  View Quiz
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PublicQuizzesPage;
