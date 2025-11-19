import React, { useEffect, useState } from "react";
import TeacherSidebar from "../components/TeacherSidebar";
import { useAuth } from "../context/AuthContext";
import "../styles/TeacherDashboard.css";
import { httpRequest } from "../api/http";

export default function TeacherDashboard() {
  const { user: authUser } = useAuth();
  const [me, setMe] = useState(null);
  const [overview, setOverview] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [topStudents, setTopStudents] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  // Update me state when authUser changes (e.g., after profile update)
  useEffect(() => {
    if (authUser) {
      setMe(authUser);
    }
  }, [authUser]);

  async function loadDashboard() {
    try {
      const meRes = await httpRequest("/auth/me", { method: "GET" }).catch(() => ({}));
      const ovRes = await httpRequest("/teacher/overview", { method: "GET" }).catch(() => ({}));

      // Dummy data fallback
      const dummyMe = {
        name: "Dr. Sarah Anderson",
        email: "sarah.anderson@school.edu",
        role: "teacher",
        avatar: "/src/assets/UserLogo.jpg"
      };

      const dummyOverview = {
        active: 8,
        upcoming: 5,
        completed: 23,
        totalStudents: 156,
        quizzes: [
          { _id: "1", title: "Mathematics Quiz 1", classSection: "Grade 10-A", subject: "Mathematics", students: 28 },
          { _id: "2", title: "Physics Chapter 3", classSection: "Grade 11-B", subject: "Physics", students: 24 },
          { _id: "3", title: "Chemistry Basics", classSection: "Grade 10-A", subject: "Chemistry", students: 28 },
          { _id: "4", title: "Biology Test", classSection: "Grade 9-C", subject: "Biology", students: 30 },
          { _id: "5", title: "History Quiz", classSection: "Grade 10-B", subject: "History", students: 26 },
          { _id: "6", title: "English Literature", classSection: "Grade 11-A", subject: "English", students: 22 },
          { _id: "7", title: "Computer Science", classSection: "Grade 12-A", subject: "Computer Science", students: 18 },
          { _id: "8", title: "Geography Test", classSection: "Grade 9-A", subject: "Geography", students: 30 }
        ],
        subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English"]
      };

      const dummyActivity = [
        { id: 1, student: "Priya Sharma", action: "Completed", quiz: "Mathematics Quiz 1", score: 94, time: "2 hours ago" },
        { id: 2, student: "Arjun Patel", action: "Completed", quiz: "Physics Chapter 3", score: 88, time: "3 hours ago" },
        { id: 3, student: "Ananya Reddy", action: "Started", quiz: "Chemistry Basics", score: null, time: "5 hours ago" },
        { id: 4, student: "Rohan Kumar", action: "Completed", quiz: "Biology Test", score: 92, time: "1 day ago" },
        { id: 5, student: "Kavya Singh", action: "Completed", quiz: "History Quiz", score: 85, time: "1 day ago" }
      ];

      const dummyTopStudents = [
        { id: 1, name: "Priya Sharma", avgScore: 94, quizzesTaken: 12, class: "Grade 10-A" },
        { id: 2, name: "Arjun Patel", avgScore: 91, quizzesTaken: 15, class: "Grade 11-B" },
        { id: 3, name: "Ananya Reddy", avgScore: 89, quizzesTaken: 10, class: "Grade 10-A" },
        { id: 4, name: "Rohan Kumar", avgScore: 87, quizzesTaken: 14, class: "Grade 9-C" },
        { id: 5, name: "Kavya Singh", avgScore: 86, quizzesTaken: 11, class: "Grade 10-B" }
      ];

      const dummyStats = {
        avgClassScore: 82,
        totalSubmissions: 342,
        pendingGrading: 8,
        classAttendance: 94
      };

      setMe(meRes.user || dummyMe);
      setOverview(ovRes.active !== undefined ? ovRes : dummyOverview);
      setRecentActivity(dummyActivity);
      setTopStudents(dummyTopStudents);
      setStats(dummyStats);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="td-root">
      <TeacherSidebar />

      <div className="td-main">
        {/* Top Bar */}
        <div className="td-top">
          <div className="td-search">
            <input placeholder="Search…" />
          </div>
          <div className="td-user">
            <img src={me?.avatar || "/src/assets/UserLogo.jpg"} />
            <div>
              <h4>{me?.name}</h4>
              <span>Teacher</span>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="td-overview">

          <div className="td-card blue">
            <h4>Active Quizzes</h4>
            <p>{overview?.active || 0}</p>
            <small>Currently running</small>
          </div>

          <div className="td-card purple">
            <h4>Total Students</h4>
            <p>{overview?.totalStudents || 0}</p>
            <small>Across all classes</small>
          </div>

          <div className="td-card pink">
            <h4>Completed</h4>
            <p>{overview?.completed || 0}</p>
            <small>This semester</small>
          </div>

          <div className="td-card green">
            <h4>Avg Score</h4>
            <p>{stats?.avgClassScore || 0}%</p>
            <small>Class average</small>
          </div>

        </div>

        {/* Main Grid */}
        <div className="td-grid">
          {/* Left Column */}
          <div className="td-left-col">
            <div className="td-card large">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="activity-item">
                    <div className="activity-info">
                      <strong>{activity.student}</strong>
                      <span className="activity-action">{activity.action} {activity.quiz}</span>
                    </div>
                    <div className="activity-meta">
                      {activity.score !== null && <span className="score">{activity.score}%</span>}
                      <span className="time">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="td-card large">
              <h3>Assign Quizzes</h3>
              <div className="quiz-list">
                {overview?.quizzes?.slice(0, 5).map((q) => (
                  <div key={q._id} className="assign-row">
                    <div className="quiz-info">
                      <span className="quiz-title">{q.title}</span>
                      <span className="quiz-class">{q.classSection}</span>
                    </div>
                    <span className="quiz-students">{q.students} students</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="td-right-col">
            <div className="td-card large">
              <h3>Top Performers</h3>
              <div className="top-students-list">
                {topStudents.map((student, index) => (
                  <div key={student.id} className="student-item">
                    <div className="student-rank">#{index + 1}</div>
                    <div className="student-info">
                      <strong>{student.name}</strong>
                      <span className="student-class">{student.class}</span>
                    </div>
                    <div className="student-stats">
                      <span className="student-score">{student.avgScore}%</span>
                      <span className="student-quizzes">{student.quizzesTaken} quizzes</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="td-card large">
              <h3>Your Courses</h3>
              <div className="courses-grid">
                {overview?.subjects?.map((s) => (
                  <div key={s} className="course-item">{s}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
