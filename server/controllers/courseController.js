import Course from '../models/courseModel.js';

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({}).populate('instructor', 'name email');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTeacherCourses = async (req, res) => {
    try {
        const courses = await Course.find({ instructor: req.user._id }).populate('instructor', 'name email');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate('instructor', 'name email');
        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a course
// @route   POST /api/admin/courses
// @access  Private/Admin
export const createCourse = async (req, res) => {
    try {
        const { title, description, instructor, duration, category, level, price, thumbnail } = req.body;

        const course = await Course.create({
            title,
            description,
            instructor,
            duration,
            category,
            level,
            price,
            thumbnail
        });

        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a course
// @route   PUT /api/admin/courses/:id
// @access  Private/Admin
export const updateCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (course) {
            course.title = req.body.title || course.title;
            course.description = req.body.description || course.description;
            course.instructor = req.body.instructor || course.instructor;
            course.duration = req.body.duration || course.duration;
            course.category = req.body.category || course.category;
            course.level = req.body.level || course.level;
            course.price = req.body.price !== undefined ? req.body.price : course.price;
            course.thumbnail = req.body.thumbnail || course.thumbnail;

            const updatedCourse = await course.save();
            res.json(updatedCourse);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a course
// @route   DELETE /api/admin/courses/:id
// @access  Private/Admin
export const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (course) {
            await course.deleteOne();
            res.json({ message: 'Course removed' });
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
