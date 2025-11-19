import { Router } from 'express';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { createAssignment, deleteAssignment, listAssignments, validateAssignment } from '../controllers/assignment.controller.js';

const router = Router();

router.use(authenticate);

router.get('/', listAssignments);
router.post('/', authorizeRoles('teacher', 'admin'), validateAssignment, createAssignment);
router.delete('/:id', authorizeRoles('teacher', 'admin'), deleteAssignment);
router.get("/", async (req, res) => {
  const assignments = await Assignment.find({ student: req.user.id })
    .populate("quiz", "title")
    .sort({ dueDate: 1 });

  res.json({ assignments });
});


export default router;


