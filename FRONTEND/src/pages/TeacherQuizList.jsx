import React, { useEffect, useState } from "react";
import TeacherSidebar from "../components/TeacherSidebar";
import "../styles/TeacherQuizList.css";
import { httpRequest } from "../api/http";

export default function TeacherQuizList() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    loadQuizzes();
  }, []);

  async function loadQuizzes() {
    try {
      const res = await httpRequest("/teacher/quizzes", { method: "GET" }).catch(() => ({ quizzes: [] }));
      
      // Dummy data fallback - same quizzes shown on student portal
      const dummyQuizzes = [
        { _id: "1", title: "Mathematics Quiz 1", subject: "Mathematics", status: "Published", classSection: "Grade 10-A" },
        { _id: "2", title: "Physics Chapter 3", subject: "Physics", status: "Published", classSection: "Grade 11-B" },
        { _id: "3", title: "Chemistry Basics", subject: "Chemistry", status: "Published", classSection: "Grade 10-A" },
        { _id: "4", title: "Biology Test", subject: "Biology", status: "Published", classSection: "Grade 9-C" },
        { _id: "5", title: "History Quiz", subject: "History", status: "Draft", classSection: "Grade 10-B" },
        { _id: "6", title: "English Literature", subject: "English", status: "Published", classSection: "Grade 11-A" },
        { _id: "7", title: "Computer Science", subject: "Computer Science", status: "Published", classSection: "Grade 12-A" },
        { _id: "8", title: "Geography Test", subject: "Geography", status: "Published", classSection: "Grade 9-A" }
      ];

      setQuizzes(res.quizzes?.length > 0 ? res.quizzes : dummyQuizzes);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="tq-root">
      <TeacherSidebar />

      <div className="tq-main">
        <h2>All Quizzes</h2>

        <div className="tq-list">
          {quizzes.length === 0 ? (
            <p>No quizzes found.</p>
          ) : (
            quizzes.map((q) => (
              <div key={q._id} className="tq-item">
                <h3>{q.title}</h3>
                <p>Subject: {q.subject}</p>
                <p>Status: {q.status}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
