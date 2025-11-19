import React, { useEffect, useState } from "react";
import TeacherSidebar from "../components/TeacherSidebar";
import "../styles/TeacherStudentPage.css";
import { FiSearch, FiBell, FiSettings } from "react-icons/fi";
import { httpRequest } from "../api/http";
import { useAuth } from "../context/AuthContext";

export default function TeacherStudentPage() {
  const { user: authUser } = useAuth();
  const [students, setStudents] = useState([]);
  const [filterClass, setFilterClass] = useState("");
  const [filterSection, setFilterSection] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    try {
      const res = await httpRequest("/teacher/students", { method: "GET" }).catch(() => ({ students: [] }));
      
      // Dummy students data
      const dummyStudents = [
        { _id: "1", name: "Priya Sharma", email: "priya.sharma@school.com", class: "10", section: "A" },
        { _id: "2", name: "Arjun Patel", email: "arjun.patel@school.com", class: "11", section: "B" },
        { _id: "3", name: "Ananya Reddy", email: "ananya.reddy@school.com", class: "10", section: "A" },
        { _id: "4", name: "Rohan Kumar", email: "rohan.kumar@school.com", class: "9", section: "C" },
        { _id: "5", name: "Kavya Singh", email: "kavya.singh@school.com", class: "10", section: "B" },
        { _id: "6", name: "Aditya Verma", email: "aditya.verma@school.com", class: "11", section: "A" },
        { _id: "7", name: "Sneha Gupta", email: "sneha.gupta@school.com", class: "9", section: "A" },
        { _id: "8", name: "Vikram Joshi", email: "vikram.joshi@school.com", class: "10", section: "C" },
        { _id: "9", name: "Ishita Mehta", email: "ishita.mehta@school.com", class: "11", section: "B" },
        { _id: "10", name: "Rahul Nair", email: "rahul.nair@school.com", class: "9", section: "B" }
      ];

      setStudents(res.students?.length > 0 ? res.students : dummyStudents);
    } catch (err) {
      console.log("Error loading students:", err);
    }
  }

  const filtered = students.filter((s) => {
    return (
      (filterClass ? s.class === filterClass : true) &&
      (filterSection ? s.section === filterSection : true)
    );
  });

  return (
    <div className="ts-root">
      <TeacherSidebar />

      <div className="ts-main">

        {/* Top Bar */}
        <div className="ts-top">
          <div className="ts-left">
            <div className="ts-search">
              <FiSearch />
              <input placeholder="Search students..." />
            </div>
          </div>

          <div className="ts-right">
            <FiBell className="ts-icon" />
            <FiSettings className="ts-icon" />

            <div className="ts-user">
              <img src={authUser?.avatarUrl || "/src/assets/UserLogo.jpg"} alt="profile" />
              <div>
                <h4>{authUser?.name || "Teacher"}</h4>
                <span>Teacher</span>
              </div>
            </div>
          </div>
        </div>

        {/* Title + Filters */}
        <div className="ts-header">
          <h2>Students ({filtered.length})</h2>
          
          <div className="ts-filters">
            <div className="filter-group">
              <label>Class</label>
              <select
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
              >
                <option value="">All</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Section</label>
              <select
                value={filterSection}
                onChange={(e) => setFilterSection(e.target.value)}
              >
                <option value="">All</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </div>

            <button className="ts-add-btn">Add Student</button>
          </div>
        </div>

        {/* Student Table */}
        <div className="ts-table">
          <div className="ts-table-header">
            <span>Name</span>
            <span>Email</span>
            <span>Class</span>
            <span>Section</span>
            <span>Actions</span>
          </div>

          {filtered.length === 0 ? (
            <div className="ts-empty">No students found</div>
          ) : (
            filtered.map((s) => (
              <div className="ts-row" key={s._id}>
                <div className="ts-user-info">
                  <div className="ts-avatar">{s.name.charAt(0)}</div>
                  <span>{s.name}</span>
                </div>

                <span>{s.email}</span>
                <span>Class {s.class}</span>
                <span>Section {s.section}</span>

                <div className="ts-actions">
                  <button className="edit-btn">Edit</button>
                  <button className="remove-btn">Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
