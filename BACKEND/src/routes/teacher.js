import express from "express";
import Quiz from "../models/Quiz.js";
import Result from "../models/Result.js";
import Assignment from "../models/Assignment.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.get("/overview", authenticate, authorizeRoles("teacher"), async (req, res) => {
  const teacherId = req.user.id;

  const quizzes = await Quiz.find({ createdBy: teacherId });

  const active = quizzes.filter(q => q.isPublished).length;
  const upcoming = quizzes.filter(q => !q.isPublished).length;

  const completed = await Result.countDocuments({
    quiz: { $in: quizzes.map(q => q._id) }
  });

  const subjects = [...new Set(quizzes.map(q => q.subject))];

  res.json({
    active,
    upcoming,
    completed,
    subjects,
    quizzes
  });
});

export default router;