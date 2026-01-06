import express from 'express';
import { getDashboardStats, getAllUsers, getTrainers } from '../controllers/adminController.js';
import { registerUser, updateUser, deleteUser } from '../controllers/adminUserController.js';
import { createCourse, updateCourse, deleteCourse, getCourses } from '../controllers/courseController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, admin, getDashboardStats);
router.get('/users', protect, admin, getAllUsers);
router.post('/users', protect, admin, registerUser);
router.put('/users/:id', protect, admin, updateUser);
router.delete('/users/:id', protect, admin, deleteUser);
router.get('/trainers', protect, admin, getTrainers);

// Course Management Routes
router.get('/courses', protect, admin, getCourses);
router.post('/courses', protect, admin, createCourse);
router.put('/courses/:id', protect, admin, updateCourse);
router.delete('/courses/:id', protect, admin, deleteCourse);

export default router;
