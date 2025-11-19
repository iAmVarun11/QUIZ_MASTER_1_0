import Quiz from '../models/Quiz.js';

export async function listPublicQuizzes(req, res) {
	const { subject } = req.query;
	const filter = { isPublic: true };
	if (subject) {
		filter.subject = subject;
	}
	const quizzes = await Quiz.find(filter)
		.select('title description subject createdAt questions')
		.populate('createdBy', 'name')
		.sort({ createdAt: -1 });
	return res.json({ quizzes });
}

export async function getPublicQuiz(req, res) {
	const { id } = req.params;
	const quiz = await Quiz.findOne({ _id: id, isPublic: true })
		.populate('createdBy', 'name');
	if (!quiz) {
		return res.status(404).json({ message: 'Quiz not found or not public' });
	}
	return res.json({ quiz });
}


