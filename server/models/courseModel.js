import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a course title']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Please assign a trainer (instructor)']
    },
    duration: {
        type: String,
        required: [true, 'Please add duration']
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    level: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        default: 'Beginner'
    },
    price: {
        type: Number,
        default: 0
    },
    thumbnail: {
        type: String,
        default: 'https://via.placeholder.com/300x200?text=Course+Thumbnail'
    }
}, {
    timestamps: true
});

const Course = mongoose.model('Course', courseSchema);

export default Course;
