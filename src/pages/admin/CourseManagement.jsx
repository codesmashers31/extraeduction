import { useState, useEffect } from 'react';
import api from '../../utils/api';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';

const CourseManagement = () => {
    const [courses, setCourses] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentCourseId, setCurrentCourseId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        instructor: '',
        description: '',
        duration: '',
        category: '',
        level: 'Beginner',
        price: 0
    });

    const fetchCourses = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/admin/courses');
            setCourses(data);
            setError(null);
        } catch (err) {
            setError('Failed to load courses');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchTrainers = async () => {
        try {
            const { data } = await api.get('/admin/trainers');
            setTrainers(data);
        } catch (err) {
            console.error('Failed to load trainers', err);
        }
    };

    useEffect(() => {
        fetchCourses();
        fetchTrainers();
    }, []);

    const columns = [
        { header: 'Program Title', accessor: 'title' },
        {
            header: 'Trainer',
            accessor: 'instructor',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-slate-800">{row.instructor?.name || 'Unassigned'}</span>
                    <span className="text-[9px] font-semibold text-slate-400">{row.instructor?.email || ''}</span>
                </div>
            )
        },
        {
            header: 'Status',
            accessor: 'level',
            render: (row) => (
                <span className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider border ${row.level === 'Advanced' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                    row.level === 'Intermediate' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        'bg-slate-50 text-slate-500 border-slate-100'
                    }`}>
                    {row.level}
                </span>
            )
        },
        {
            header: 'Metadata',
            accessor: 'category',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">{row.category}</span>
                    <span className="text-[9px] font-semibold text-slate-400 tracking-tight">{row.duration}</span>
                </div>
            )
        },
        {
            header: 'Commercial',
            accessor: 'price',
            render: (row) => (
                <span className="text-xs font-black text-slate-800">
                    ${row.price || 'Free'}
                </span>
            )
        },
        {
            header: 'Manage',
            accessor: 'actions',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handleEdit(row)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => handleDelete(row._id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            )
        },
    ];

    const openAddModal = () => {
        setIsEditing(false);
        setFormData({ title: '', instructor: '', description: '', duration: '', category: '', level: 'Beginner', price: 0 });
        setIsModalOpen(true);
    };

    const handleEdit = (course) => {
        setIsEditing(true);
        setCurrentCourseId(course._id);
        setFormData({
            title: course.title,
            instructor: course.instructor?._id || '',
            description: course.description,
            duration: course.duration,
            category: course.category,
            level: course.level,
            price: course.price
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this program?')) {
            try {
                await api.delete(`/admin/courses/${id}`);
                fetchCourses();
            } catch (err) {
                alert('An error occurred during removal');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/admin/courses/${currentCourseId}`, formData);
            } else {
                await api.post('/admin/courses', formData);
            }
            setIsModalOpen(false);
            setFormData({ title: '', instructor: '', description: '', duration: '', category: '', level: 'Beginner', price: 0 });
            fetchCourses();
        } catch (err) {
            alert(err.response?.data?.message || 'Transaction failed');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-10 h-10 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Program Curator</h2>
                    <p className="text-slate-500 text-[10px] mt-1 font-black tracking-widest opacity-60 uppercase">Assign Curriculums to Specialized Trainers</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all active:scale-95"
                >
                    + Launch New Curriculum
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-2xl text-center uppercase tracking-widest">
                    {error}
                </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-8">
                <Table columns={columns} data={courses} />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={isEditing ? 'Curriculum Revision' : 'Initialize Performance curriculum'}
            >
                <form onSubmit={handleSubmit} className="space-y-6 p-2 text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5 md:col-span-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Program Designation</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 transition-all font-mono"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g. ADVANCED NEURAL NETWORKS"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Trainer</label>
                            <select
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 transition-all appearance-none"
                                value={formData.instructor}
                                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                            >
                                <option value="">Select a Professional Trainer</option>
                                {trainers.map(t => (
                                    <option key={t._id} value={t._id}>{t.name} ({t.email})</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Operational Category</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-slate-50 transition-all"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Temporal Duration</label>
                            <input
                                type="text"
                                required
                                placeholder="8 Weeks / 60 Hours"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-slate-50 transition-all"
                                value={formData.duration}
                                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Complexity Vector</label>
                            <select
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:bg-white transition-all appearance-none"
                                value={formData.level}
                                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                            >
                                <option value="Beginner">Level 0: Beginner</option>
                                <option value="Intermediate">Level 1: Intermediate</option>
                                <option value="Advanced">Level 2: Advanced</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Program Syllabus / Description</label>
                        <textarea
                            required
                            rows="4"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-slate-50 transition-all resize-none"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100 mt-4 active:scale-95"
                    >
                        {isEditing ? 'Execute Protocol Change' : 'Finalize Curriculum Deployment'}
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default CourseManagement;
