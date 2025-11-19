import { Router } from 'express';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { 
  myResults, 
  resultsForQuiz, 
  submitResult, 
  validateSubmission,
  leaderboard
} from '../controllers/result.controller.js';

const router = Router();

router.use(authenticate);

router.get('/my', myResults);
router.get('/quiz/:quizId', authorizeRoles('teacher', 'admin'), resultsForQuiz);

router.get('/leaderboard', authorizeRoles('teacher', 'admin', 'student'), leaderboard);

router.post('/submit', validateSubmission, submitResult);
router.get("/leaderboard", async (req, res) => {
  const top = await Result.aggregate([
    { $group: { _id: "$student", avgScore: { $avg: "$score" } } },
    { $sort: { avgScore: -1 } },
    { $limit: 5 }
  ]);

  const final = await Promise.all(
    top.map(async (s) => {
      const user = await User.findById(s._id).select("name");
      return { _id: s._id, avgScore: s.avgScore, user };
    })
  );

  res.json({ leaderboard: final });
});


export default router;
