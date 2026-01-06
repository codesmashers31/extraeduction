import express from 'express';
import { getTeacherStats } from '../controllers/teacherController.js';
import { getStudents, addStudent, updateStudent, deleteStudent, enrollStudent } from '../controllers/studentController.js';
import { getTeacherCourses } from '../controllers/courseController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Middleware to check if user is a teacher
const teacher = (req, res, next) => {
    if (req.user && (req.user.role === 'teacher' || req.user.role === 'admin')) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as a teacher' });
    }
};

router.get('/stats', protect, teacher, getTeacherStats);
router.get('/courses', protect, teacher, getTeacherCourses);

// Student Management Routes
router.get('/students', protect, teacher, getStudents);
router.post('/students', protect, teacher, addStudent);
router.put('/students/:id', protect, teacher, updateStudent);
router.delete('/students/:id', protect, teacher, deleteStudent);
router.post('/students/:id/enroll', protect, teacher, enrollStudent);

export default router;
