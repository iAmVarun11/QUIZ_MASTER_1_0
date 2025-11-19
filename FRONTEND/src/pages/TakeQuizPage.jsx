// src/pages/TakeQuizPage.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/TakeQuizPage.css";
import { httpRequest } from "../api/http";
import { useParams, useNavigate } from "react-router-dom";
import { FiSettings } from "react-icons/fi";

export default function TakeQuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  // Timer
  const [secondsLeft, setSecondsLeft] = useState(900); // 15 min

  useEffect(() => {
    loadQuiz();

    const interval = setInterval(() => {
      setSecondsLeft((sec) => {
        if (sec <= 1) {
          clearInterval(interval);
          handleSubmit();
        }
        return sec - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  async function loadQuiz() {
    try {
      const res = await httpRequest(`/quizzes/${id}`, { method: "GET" });
      setQuiz(res.quiz);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  function selectOption(optionIndex) {
    setAnswers({ ...answers, [current]: optionIndex });
  }

  async function handleSubmit() {
    try {
      const res = await httpRequest("/results/submit", {
        method: "POST",
        body: JSON.stringify({
          quizId: quiz._id,
          answers,
        }),
      });
      navigate("/student/quiz/result", { state: res });
    } catch (err) {
      console.error(err);
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  if (loading) return <div className="tq-loading">Loading...</div>;
  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return <div className="tq-loading">No questions available</div>;
  }

  const q = quiz.questions[current];

  return (
    <div className="tq2-root">
      <Sidebar />

      <div className="tq2-content">
        {/* HEADER */}
        <div className="tq2-topbar">
          <div className="tq2-user">
            <img
              src="/src/assets/UserLogo.jpg"
              className="tq2-avatar"
              alt=""
            />
            <div>
              <h4>Varun</h4>
              <span>Student</span>
            </div>
          </div>

          <div className="tq2-timer">
            <svg className="tq2-timer-ring" viewBox="0 0 36 36">
              <path
                className="tq2-bg"
                d="M18 2 a 16 16 0 1 1 0 32 a 16 16 0 1 1 0 -32"
              />
              <path
                className="tq2-progress"
                strokeDasharray={`${(secondsLeft / 900) * 100}, 100`}
                d="M18 2 a 16 16 0 1 1 0 32 a 16 16 0 1 1 0 -32"
              />
            </svg>
            <div className="tq2-time">{formatTime(secondsLeft)}</div>
          </div>

          <FiSettings className="tq2-settings" />
        </div>

        {/* QUESTION NUMBER */}
        <h2 className="tq2-qcount">
          Question {current + 1} of {quiz.questions.length}
        </h2>

        {/* QUESTION BOX */}
        <div className="tq2-question-box">{q.text || q.question}</div>

        {/* OPTIONS */}
        <div className="tq2-options">
          {q.options.map((opt, i) => (
            <div
              key={i}
              className={
                answers[current] === i
                  ? "tq2-option active"
                  : "tq2-option"
              }
              onClick={() => selectOption(i)}
            >
              <span className="tq2-radio">
                {answers[current] === i ? "●" : "○"}
              </span>
              {opt.text || opt}
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="tq2-bottom">
          <button
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
            className="tq2-prev"
          >
            Previous
          </button>

          {/* DOTS */}
          <div className="tq2-dots">
            {quiz.questions.map((_, i) => (
              <span
                key={i}
                className={i === current ? "dot active" : "dot"}
                onClick={() => setCurrent(i)}
              >
                {i + 1}
              </span>
            ))}
          </div>

          {current === quiz.questions.length - 1 ? (
            <button className="tq2-next" onClick={handleSubmit}>
              Submit
            </button>
          ) : (
            <button
              className="tq2-next"
              onClick={() => setCurrent(current + 1)}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
