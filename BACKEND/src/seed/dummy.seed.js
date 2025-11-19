import mongoose from "mongoose";
import dotenv from "dotenv";

import User from "../models/User.js";
import Quiz from "../models/Quiz.js";
import Result from "../models/Result.js";
import Assignment from "../models/Assignment.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to DB");

    /* ---------------------- STUDENT ---------------------- */
    const student = await User.create({
      name: "Varun Gaur",
      email: "varun@student.com",
      password: "$2b$10$zbzpZk4xqeqWAqHk56uF5u6yWvby9n8tZf0KCWPVNuNtlyh/lf1dS", //123456
      role: "student",
      avatarUrl: "/avatars/varun.png"
    });

    console.log("Student added");

    /* ---------------------- TEACHER ---------------------- */
    const teacher = await User.create({
      name: "Mrs. Sarah",
      email: "teacher@s.com",
      password: "$2b$10$zbzpZk4xqeqWAqHk56uF5u6yWvby9n8tZf0KCWPVNuNtlyh/lf1dS", //123456
      role: "teacher",
      avatarUrl: "/avatars/teacher.png"
    });

    console.log("Teacher added");

    /* ---------------------- QUIZZES ---------------------- */
    const mathQuiz = await Quiz.create({
      title: "Mathematics Quiz A",
      subject: "Mathematics",
      quizType: "multiple-choice",
      questions: [
        {
          text: "5 + 3 = ?",
          options: [
            { text: "6" },
            { text: "8" },
            { text: "10" },
            { text: "12" }
          ],
          correctOptionIndex: 1,
        }
      ],
      createdBy: teacher._id,
      isPublished: true,
      classSection: "8A"
    });

    const scienceQuiz = await Quiz.create({
      title: "Science Quiz B",
      subject: "Science",
      quizType: "multiple-choice",
      questions: [
        {
          text: "H2O is?",
          options: [
            { text: "Hydrogen" },
            { text: "Water" },
            { text: "Oxygen" }
          ],
          correctOptionIndex: 1,
        }
      ],
      createdBy: teacher._id,
      isPublished: true,
      classSection: "10B"
    });

    console.log("Quizzes added");

    /* ---------------------- ASSIGNMENTS ---------------------- */
    await Assignment.create([
      {
        student: student._id,
        quiz: mathQuiz._id,
        dueDate: new Date(Date.now() + 86400000 * 5),
      },
      {
        student: student._id,
        quiz: scienceQuiz._id,
        dueDate: new Date(Date.now() + 86400000 * 7),
      }
    ]);

    console.log("Assignments added");

    /* ---------------------- RESULTS ---------------------- */
    await Result.create([
      { student: student._id, quiz: mathQuiz._id, score: 92 },
      { student: student._id, quiz: scienceQuiz._id, score: 78 }
    ]);

    console.log("Results added");

    console.log("Dummy Data Inserted Successfully ✔");
    process.exit();

  } catch (err) {
    console.error("SEED ERROR:", err);
    process.exit(1);
  }
}

seed();
