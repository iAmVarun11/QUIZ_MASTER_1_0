// src/pages/QuizListPage.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/QuizListPage.css";
import { httpRequest } from "../api/http";
import { useNavigate } from "react-router-dom";

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadQuizzes();
  }, []);

  async function loadQuizzes() {
    try {
      const res = await httpRequest("/quizzes", { method: "GET" });
      setQuizzes(res.quizzes || []);
    } catch (err) {
      console.error("Quiz load failed:", err);
    }
    setLoading(false);
  }

  return (
    <div className="quizlist-root">
      <Sidebar />

      <div className="quizlist-content">
        <h2 className="ql-title">Quizzes</h2>

        {loading ? (
          <div className="ql-loading">Loading quizzes...</div>
        ) : quizzes.length === 0 ? (
          <div className="ql-empty">No quizzes available</div>
        ) : (
          <div className="ql-list">
            {quizzes.map((q) => (
              <div className="ql-card" key={q._id}>
                <div className="ql-info">
                  <h3 className="ql-subject">{q.subject || "Untitled"}</h3>
                  <p className="ql-title-small">{q.title || "Quiz"}</p>
                </div>

                <button
                  className="ql-take-btn"
                  onClick={() => navigate(`/student/quiz/${q._id}`)}
                >
                  Take
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
