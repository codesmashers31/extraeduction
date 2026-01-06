import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/userModel.js';

dotenv.config();

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Create Admin
        const adminExists = await User.findOne({ email: 'admin@edu.com' });
        if (!adminExists) {
            await User.create({
                name: 'Admin User',
                email: 'admin@edu.com',
                password: 'password123',
                role: 'admin'
            });
            console.log('Admin user created successfully');
        }

        // Create Teacher
        const teacherExists = await User.findOne({ email: 'teacher@edu.com' });
        if (!teacherExists) {
            await User.create({
                name: 'Jane Doe',
                email: 'teacher@edu.com',
                password: 'password123',
                role: 'teacher'
            });
            console.log('Teacher user created successfully');
        }

        // Create Student
        const studentExists = await User.findOne({ email: 'student1@edu.com' });
        if (!studentExists) {
            await User.create({
                name: 'Student One',
                email: 'student1@edu.com',
                password: 'password123',
                role: 'student'
            });
            console.log('Student user created successfully');
        }

        console.log('--- Demo Credentials ---');
        console.log('Admin: admin@edu.com / password123');
        console.log('Teacher: teacher@edu.com / password123');
        console.log('Student: student1@edu.com / password123');
        process.exit();
    } catch (error) {
        console.error('Error seeding:', error.message);
        process.exit(1);
    }
};

seed();
