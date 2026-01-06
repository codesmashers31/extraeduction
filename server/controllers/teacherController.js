import Course from '../models/courseModel.js';
import User from '../models/userModel.js';

// @desc    Get teacher dashboard stats
// @route   GET /api/teacher/stats
// @access  Private/Teacher
export const getTeacherStats = async (req, res) => {
    try {
        const totalCourses = await Course.countDocuments({ instructor: req.user._id });

        // Find students enrolled in courses taught by this teacher
        const taughtCourses = await Course.find({ instructor: req.user._id }).select('_id');
        const taughtCourseIds = taughtCourses.map(c => c._id);

        const totalStudents = await User.countDocuments({
            role: 'student',
            enrolledCourses: { $in: taughtCourseIds }
        });

        res.json({
            courses: totalCourses,
            students: totalStudents,
            pendingReviews: 12,
            engagement: [40, 70, 45, 90, 65, 80, 50]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
