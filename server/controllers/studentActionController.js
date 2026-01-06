import User from '../models/userModel.js';
import Course from '../models/courseModel.js';

// @desc    Get enrolled courses for logged in student
// @route   GET /api/student/my-courses
export const getMyCourses = async (req, res) => {
    try {
        const student = await User.findById(req.user._id).populate({
            path: 'enrolledCourses',
            populate: {
                path: 'instructor',
                select: 'name email'
            }
        });

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student.enrolledCourses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all available courses (Course Catalog)
// @route   GET /api/student/catalog
export const getCourseCatalog = async (req, res) => {
    try {
        const courses = await Course.find({}).populate('instructor', 'name email');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Enroll self in a course
// @route   POST /api/student/enroll
export const enrollInCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const student = await User.findById(req.user._id);

        if (!student) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if already enrolled
        if (student.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ message: 'You are already enrolled in this course' });
        }

        student.enrolledCourses.push(courseId);
        await student.save();

        res.json({ message: 'Successfully enrolled in course' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get student dashboard stats
// @route   GET /api/student/stats
export const getStudentStats = async (req, res) => {
    try {
        const student = await User.findById(req.user._id);
        const enrolledCount = student.enrolledCourses.length;

        // Placeholder for real assignment logic
        const pendingAssignments = 4;

        res.json({
            enrolledCount,
            pendingAssignments,
            achievement: 'Top Tier'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
