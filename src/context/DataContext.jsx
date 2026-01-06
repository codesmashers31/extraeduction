/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const MOCK_COURSES = [
    { id: 1, title: 'Introduction to React', instructor: 'Jane Doe', description: 'Learn the basics of React.', students: [101, 102] },
    { id: 2, title: 'Advanced JavaScript', instructor: 'John Smith', description: 'Deep dive into JS concepts.', students: [101] },
];

const MOCK_USERS = [
    { id: 1, name: 'Admin User', email: 'admin@edu.com', role: 'admin' },
    { id: 2, name: 'Jane Doe', email: 'teacher@edu.com', role: 'teacher' },
    { id: 101, name: 'Student One', email: 'student1@edu.com', role: 'student' },
    { id: 102, name: 'Student Two', email: 'student2@edu.com', role: 'student' },
    { id: 103, name: 'Student Three', email: 'student3@edu.com', role: 'student' },
    { id: 104, name: 'Student Four', email: 'student4@edu.com', role: 'student' },
    { id: 105, name: 'Student Five', email: 'student5@edu.com', role: 'student' },

];

export const DataProvider = ({ children }) => {
    const [courses, setCourses] = useState(() => {
        if (typeof window === 'undefined') return [];
        const storedCourses = localStorage.getItem('courses');
        if (storedCourses) {
            try {
                const parsed = JSON.parse(storedCourses);
                return Array.isArray(parsed) ? parsed : [];
            } catch (error) {
                console.error('Failed to parse courses from localStorage', error);
                return [];
            }
        }

        localStorage.setItem('courses', JSON.stringify(MOCK_COURSES));
        return MOCK_COURSES;
    });

    const [users, setUsers] = useState(() => {
        if (typeof window === 'undefined') return [];
        const storedUsers = localStorage.getItem('users');
        if (storedUsers) {
            try {
                const parsed = JSON.parse(storedUsers);
                return Array.isArray(parsed) ? parsed : [];
            } catch (error) {
                console.error('Failed to parse users from localStorage', error);
                return [];
            }
        }

        localStorage.setItem('users', JSON.stringify(MOCK_USERS));
        return MOCK_USERS;
    });

    // Helper to sync state to local storage
    const updateCourses = (newCourses) => {
        setCourses(newCourses);
        if (typeof window !== 'undefined') {
            localStorage.setItem('courses', JSON.stringify(newCourses));
        }
    };

    const addCourse = (course) => {
        if (courses.some(c => c.title === course.title)) {
            return { success: false, message: 'Course with this title already exists.' };
        }
        const newCourses = [...courses, { ...course, id: Date.now() }];
        updateCourses(newCourses);
        return { success: true, message: 'Course added successfully.' };
    };

    const deleteCourse = (courseId) => {
        const newCourses = courses.filter(c => c.id !== courseId);
        updateCourses(newCourses);
        return { success: true, message: 'Course deleted successfully.' };
    };

    // User Management Helpers
    const updateUsers = (newUsers) => {
        setUsers(newUsers);
        if (typeof window !== 'undefined') {
            localStorage.setItem('users', JSON.stringify(newUsers));
        }
    };

    const addUser = (user) => {
        if (users.some(u => u.email === user.email)) {
            return { success: false, message: 'User with this email already exists.' };
        }
        const newUsers = [...users, { ...user, id: Date.now() }];
        updateUsers(newUsers);
        return { success: true, message: 'User added successfully.' };
    };

    const updateUser = (updatedUser) => {
        const newUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
        updateUsers(newUsers);
        return { success: true, message: 'User updated successfully.' };
    };

    const deleteUser = (userId) => {
        const newUsers = users.filter(u => u.id !== userId);
        updateUsers(newUsers);
        return { success: true, message: 'User deleted successfully.' };
    };

    // Assignment Helpers
    const [assignments, setAssignments] = useState(() => {
        if (typeof window === 'undefined') return [];
        const storedAssignments = localStorage.getItem('assignments');
        if (!storedAssignments) return [];

        try {
            const parsed = JSON.parse(storedAssignments);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error('Failed to parse assignments from localStorage', error);
            return [];
        }
    });

    const updateAssignments = (newAssignments) => {
        setAssignments(newAssignments);
        if (typeof window !== 'undefined') {
            localStorage.setItem('assignments', JSON.stringify(newAssignments));
        }
    };

    const addAssignment = (assignment) => {
        if (assignments.some(a => a.title === assignment.title && a.courseId === assignment.courseId)) {
            return { success: false, message: 'Assignment with this title already exists for this course.' };
        }
        const newAssignments = [...assignments, { ...assignment, id: Date.now() }];
        updateAssignments(newAssignments);
        return { success: true, message: 'Assignment added successfully.' };
    };

    const updateAssignment = (updatedAssignment) => {
        const newAssignments = assignments.map(a => a.id === updatedAssignment.id ? updatedAssignment : a);
        updateAssignments(newAssignments);
        return { success: true, message: 'Assignment updated successfully.' };
    };

    const deleteAssignment = (assignmentId) => {
        const newAssignments = assignments.filter(a => a.id !== assignmentId);
        updateAssignments(newAssignments);
        return { success: true, message: 'Assignment deleted successfully.' };
    };

    // Material Helpers
    const [materials, setMaterials] = useState(() => {
        if (typeof window === 'undefined') return [];
        const storedMaterials = localStorage.getItem('materials');

        if (storedMaterials) {
            try {
                const parsed = JSON.parse(storedMaterials);
                return Array.isArray(parsed) ? parsed : [];
            } catch (error) {
                console.error('Failed to parse materials from localStorage', error);
                return [];
            }
        }

        // Initial Mock Materials
        const mockMaterials = [
            { id: 1, courseId: 1, title: 'React Basics PDF', fileName: 'react-basics.pdf' },
            { id: 2, courseId: 1, title: 'Component Lifecycle', fileName: 'lifecycle.mp4' },
            { id: 3, courseId: 2, title: 'JS Closures', fileName: 'closures-guide.pdf' }
        ];

        localStorage.setItem('materials', JSON.stringify(mockMaterials));
        return mockMaterials;
    });

    const updateMaterials = (newMaterials) => {
        setMaterials(newMaterials);
        if (typeof window !== 'undefined') {
            localStorage.setItem('materials', JSON.stringify(newMaterials));
        }
    };

    const addMaterial = (material) => {
        const newMaterials = [...materials, { ...material, id: Date.now() }];
        updateMaterials(newMaterials);
        return { success: true, message: 'Material added successfully.' };
    };

    const deleteMaterial = (materialId) => {
        const newMaterials = materials.filter(m => m.id !== materialId);
        updateMaterials(newMaterials);
        return { success: true, message: 'Material deleted successfully.' };
    };

    // Submissions Management
    const [submissions, setSubmissions] = useState(() => {
        if (typeof window === 'undefined') return [];
        const storedSubmissions = localStorage.getItem('submissions');
        if (!storedSubmissions) return [];

        try {
            const parsed = JSON.parse(storedSubmissions);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error('Failed to parse submissions from localStorage', error);
            return [];
        }
    });

    const submitAssignment = (submission) => {
        // submission: { id, studentId, assignmentId, text, fileName, fileContent, date }
        const newSubmission = { ...submission, id: Date.now(), date: new Date().toISOString(), status: 'pending', marks: null, feedback: '' };
        const newSubmissions = [...submissions, newSubmission];
        setSubmissions(newSubmissions);
        if (typeof window !== 'undefined') {
            localStorage.setItem('submissions', JSON.stringify(newSubmissions));
        }
        return { success: true, message: 'Task submitted successfully!' };
    };

    const gradeSubmission = (submissionId, gradeData) => {
        // gradeData: { marks, feedback }
        const newSubmissions = submissions.map(s =>
            s.id === submissionId ? { ...s, ...gradeData, status: 'graded' } : s
        );
        setSubmissions(newSubmissions);
        if (typeof window !== 'undefined') {
            localStorage.setItem('submissions', JSON.stringify(newSubmissions));
        }
        return { success: true, message: 'Grade assigned successfully!' };
    };

    // Attendance Helpers
    const [attendance, setAttendance] = useState(() => {
        if (typeof window === 'undefined') return [];
        const storedAttendance = localStorage.getItem('attendance');
        if (!storedAttendance) return [];

        try {
            const parsed = JSON.parse(storedAttendance);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error('Failed to parse attendance from localStorage', error);
            return [];
        }
    });

    const updateAttendance = (newAttendance) => {
        setAttendance(newAttendance);
        if (typeof window !== 'undefined') {
            localStorage.setItem('attendance', JSON.stringify(newAttendance));
        }
    };

    const markAttendance = (date, studentId, status) => {
        // Remove existing record for this student and date if exists
        const filtered = attendance.filter(a => !(a.date === date && a.studentId === studentId));
        const newRecord = { date, studentId, status };
        const newAttendance = [...filtered, newRecord];
        updateAttendance(newAttendance);
        return { success: true, message: 'Attendance marked.' };
    };

    const getAttendance = (date, studentId) => {
        const record = attendance.find(a => a.date === date && a.studentId === studentId);
        return record ? record.status : 'undefined';
    };

    return (
        <DataContext.Provider value={{
            courses, users, assignments, addCourse, deleteCourse,
            addUser, updateUser, deleteUser, addAssignment, updateAssignment,
            deleteAssignment, materials, addMaterial, deleteMaterial,
            attendance, markAttendance, getAttendance,
            submissions, submitAssignment, gradeSubmission
        }}>
            {children}
        </DataContext.Provider>
    );
};
