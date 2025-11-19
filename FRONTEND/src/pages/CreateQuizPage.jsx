// FRONTEND/src/pages/CreateQuizPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/CreateQuizPage.css";
import { apiCreateQuiz } from "../api/quizzes";

function emptyQuestion() {
  return {
    text: "",
    options: [{ text: "" }, { text: "" }, { text: "" }, { text: "" }],
    correctOptionIndex: 0,
    points: 1,
  };
}

export default function CreateQuizPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [isPublic, setIsPublic] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const addQuestion = () => setQuestions(qs => [...qs, emptyQuestion()]);
  
  const removeQuestion = (idx) => {
    if (questions.length === 1) return;
    setQuestions(qs => qs.filter((_, i) => i !== idx));
  };

  const updateQuestionText = (idx, text) => {
    setQuestions(qs => qs.map((q, i) => i === idx ? { ...q, text } : q));
  };

  const updateOption = (qIdx, optIdx, text) => {
    setQuestions(qs => qs.map((q, i) => {
      if (i !== qIdx) return q;
      const options = q.options.map((o, oi) => oi === optIdx ? { text } : o);
      return { ...q, options };
    }));
  };

  const addOption = (qIdx) => {
    setQuestions(qs => qs.map((q, i) => 
      i === qIdx ? { ...q, options: [...q.options, { text: "" }] } : q
    ));
  };

  const removeOption = (qIdx, optIdx) => {
    setQuestions(qs => qs.map((q, i) => {
      if (i !== qIdx || q.options.length <= 2) return q;
      return { ...q, options: q.options.filter((_, oi) => oi !== optIdx) };
    }));
  };

  const setCorrectAnswer = (qIdx, optIdx) => {
    setQuestions(qs => qs.map((q, i) => 
      i === qIdx ? { ...q, correctOptionIndex: optIdx } : q
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert("Please enter a quiz title");
      return;
    }

    if (questions.some(q => !q.text.trim())) {
      alert("All questions must have text");
      return;
    }

    if (questions.some(q => q.options.some(o => !o.text.trim()))) {
      alert("All options must have text");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title,
        description,
        subject,
        questions,
        isPublic,
        isPublished,
        settings: {
          timeLimitMinutes: parseInt(timeLimitMinutes) || 0,
          shuffleQuestions: false
        }
      };
      
      await apiCreateQuiz(payload);
      alert("Quiz created successfully!");
      navigate("/teacher/quizzes");
    } catch (err) {
      alert(err.message || "Error creating quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="teacher-root">
      <Sidebar />
      <div className="teacher-main">
        <div className="teacher-header">
          <h2>Create Quiz</h2>
        </div>

        <form className="create-quiz-form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="field">
              <label>Title *</label>
              <input 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder="Quiz title" 
                required
              />
            </div>

            <div className="field">
              <label>Subject</label>
              <select value={subject} onChange={e => setSubject(e.target.value)}>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Biology</option>
                <option>English</option>
                <option>History</option>
                <option>Geography</option>
                <option>Computer Science</option>
              </select>
            </div>

            <div className="field">
              <label>Time Limit (minutes, 0 = unlimited)</label>
              <input 
                type="number" 
                min="0"
                value={timeLimitMinutes} 
                onChange={e => setTimeLimitMinutes(e.target.value)} 
                placeholder="0"
              />
            </div>
          </div>

          <div className="field">
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="Brief description of the quiz"
              rows="3"
            />
          </div>

          <div className="questions">
            {questions.map((q, qi) => (
              <div className="question-card" key={qi}>
                <div className="q-header">
                  <h4>Question {qi + 1}</h4>
                  <div className="q-actions">
                    <button 
                      type="button" 
                      onClick={() => removeQuestion(qi)} 
                      disabled={questions.length === 1}
                      className="btn-remove"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <textarea 
                  placeholder="Enter the quiz question here..." 
                  value={q.text} 
                  onChange={e => updateQuestionText(qi, e.target.value)} 
                  rows="2"
                  required
                />

                <div className="options-grid">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className="option-item">
                      <div className="option-header">
                        <label>
                          <input 
                            type="radio" 
                            name={`correct-${qi}`}
                            checked={q.correctOptionIndex === oi}
                            onChange={() => setCorrectAnswer(qi, oi)}
                          />
                          Option {String.fromCharCode(65 + oi)}
                        </label>
                        {q.options.length > 2 && (
                          <button 
                            type="button" 
                            onClick={() => removeOption(qi, oi)}
                            className="btn-remove-opt"
                          >
                            ×
                          </button>
                        )}
                      </div>
                      <input 
                        value={opt.text} 
                        onChange={e => updateOption(qi, oi, e.target.value)} 
                        placeholder={`Enter option ${String.fromCharCode(65 + oi)}...`}
                        required
                      />
                    </div>
                  ))}
                </div>

                <div className="q-bottom">
                  <button type="button" onClick={() => addOption(qi)} className="btn-add-option">
                    + Add Option
                  </button>
                  <div className="points-field">
                    <label>Points:</label>
                    <input 
                      type="number" 
                      min="1"
                      value={q.points}
                      onChange={e => {
                        const val = parseInt(e.target.value) || 1;
                        setQuestions(qs => qs.map((question, i) => 
                          i === qi ? { ...question, points: val } : question
                        ));
                      }}
                      style={{ width: '60px' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="controls">
            <button type="button" className="add-q" onClick={addQuestion}>
              + Add Question
            </button>

            <div className="toggles">
              <label>
                <input 
                  type="checkbox" 
                  checked={isPublished} 
                  onChange={e => setIsPublished(e.target.checked)} 
                /> 
                Publish (visible to assigned students)
              </label>
              <label>
                <input 
                  type="checkbox" 
                  checked={isPublic} 
                  onChange={e => setIsPublic(e.target.checked)} 
                /> 
                Make Public (visible to everyone)
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate("/teacher/quizzes")} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-save">
              {loading ? "Saving..." : "Save Quiz"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
