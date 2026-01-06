import express from 'express';
import { getMyCourses, getCourseCatalog, enrollInCourse, getStudentStats } from '../controllers/studentActionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Middleware to check if user is a student
const student = (req, res, next) => {
    if (req.user && req.user.role === 'student') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as a student' });
    }
};

router.get('/my-courses', protect, student, getMyCourses);
router.get('/stats', protect, student, getStudentStats);
router.get('/catalog', protect, student, getCourseCatalog);
router.post('/enroll', protect, student, enrollInCourse);

export default router;
