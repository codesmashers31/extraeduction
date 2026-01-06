import User from '../models/userModel.js';

// @desc    Get all students (Teacher view)
// @route   GET /api/teacher/students
export const getStudents = async (req, res) => {
    try {
        const students = await User.find({ role: 'student' })
            .select('-password')
            .populate('enrolledCourses', 'title category');
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Enroll student in a course
// @route   POST /api/teacher/students/:id/enroll
export const enrollStudent = async (req, res) => {
    try {
        const student = await User.findById(req.params.id);
        const { courseId } = req.body;

        if (student && student.role === 'student') {
            // Check if already enrolled
            if (student.enrolledCourses.includes(courseId)) {
                return res.status(400).json({ message: 'Student already enrolled in this course' });
            }

            student.enrolledCourses.push(courseId);
            await student.save();
            res.json({ message: 'Enrollment successful', student });
        } else {
            res.status(404).json({ message: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new student
// @route   POST /api/teacher/students
export const addStudent = async (req, res) => {
    try {
        const { name, email, rollNo, department, isActive } = req.body;

        const studentExists = await User.findOne({ email });
        if (studentExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const student = await User.create({
            name,
            email,
            password: 'password123', // Default password
            role: 'student',
            rollNo,
            department,
            isActive: isActive !== undefined ? isActive : true
        });

        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update student details
// @route   PUT /api/teacher/students/:id
export const updateStudent = async (req, res) => {
    try {
        const student = await User.findById(req.params.id);

        if (student) {
            student.name = req.body.name || student.name;
            student.email = req.body.email || student.email;
            student.rollNo = req.body.rollNo || student.rollNo;
            student.department = req.body.department || student.department;
            student.isActive = req.body.isActive !== undefined ? req.body.isActive : student.isActive;

            const updatedStudent = await student.save();
            res.json(updatedStudent);
        } else {
            res.status(404).json({ message: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a student
// @route   DELETE /api/teacher/students/:id
export const deleteStudent = async (req, res) => {
    try {
        const student = await User.findById(req.params.id);

        if (student && student.role === 'student') {
            await student.deleteOne();
            res.json({ message: 'Student removed' });
        } else {
            res.status(404).json({ message: 'Student not found or not a student' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
