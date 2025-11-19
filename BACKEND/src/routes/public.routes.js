import { Router } from 'express';
import { listPublicQuizzes, getPublicQuiz } from '../controllers/public.controller.js';

const router = Router();

router.get('/quizzes', listPublicQuizzes);
router.get('/quizzes/:id', getPublicQuiz);

export default router;


