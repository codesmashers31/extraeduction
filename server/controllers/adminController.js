import User from '../models/userModel.js';
import Course from '../models/courseModel.js';

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const studentCount = await User.countDocuments({ role: 'student' });
        const teacherCount = await User.countDocuments({ role: 'teacher' });
        const adminCount = await User.countDocuments({ role: 'admin' });

        const totalCourses = await Course.countDocuments();
        const totalRevenue = 0; // Keeping revenue 0 for now

        res.json({
            users: {
                total: totalUsers,
                students: studentCount,
                teachers: teacherCount,
                admins: adminCount
            },
            courses: totalCourses,
            revenue: totalRevenue
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// @desc    Get all trainers
// @route   GET /api/admin/trainers
// @access  Private/Admin
export const getTrainers = async (req, res) => {
    try {
        const trainers = await User.find({ role: 'teacher' }).select('-password');
        res.json(trainers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
