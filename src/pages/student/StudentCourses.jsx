import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';

const StudentCourses = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [catalogCourses, setCatalogCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('my-courses'); // 'my-courses' or 'catalog'
    const [viewMode, setViewMode] = useState('grid');

    const fetchData = async () => {
        try {
            setLoading(true);
            const [enrolledRes, catalogRes] = await Promise.all([
                api.get('/student/my-courses'),
                api.get('/student/catalog')
            ]);
            setEnrolledCourses(enrolledRes.data);
            setCatalogCourses(catalogRes.data);
            setError(null);
        } catch (err) {
            setError('Failed to load course information');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEnroll = async (courseId) => {
        try {
            await api.post('/student/enroll', { courseId });
            alert('Successfully assigned curriculum to your profile!');
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Assignment failed');
        }
    };

    const isEnrolled = (courseId) => {
        return enrolledCourses.some(c => c._id === courseId);
    };

    const displayedCourses = activeTab === 'my-courses'
        ? enrolledCourses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
        : catalogCourses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-10 h-10 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500">
            {/* Dynamic Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-left">
                <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">
                        {activeTab === 'my-courses' ? 'Active Learning Matrix' : 'Global Curriculum Catalog'}
                    </h2>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1 opacity-60">
                        {activeTab === 'my-courses' ? 'Your assigned specialized tracks' : 'Discover and assign new programs to your profile'}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                        <button
                            onClick={() => setActiveTab('my-courses')}
                            className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'my-courses' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-indigo-600'}`}
                        >
                            My Programs
                        </button>
                        <button
                            onClick={() => setActiveTab('catalog')}
                            className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'catalog' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-indigo-600'}`}
                        >
                            Browse All
                        </button>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="Filter by title or technology..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 outline-none transition-all shadow-sm shadow-slate-100/50"
                    />
                    <svg className="h-5 w-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <div className="bg-white px-6 py-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3 min-w-[140px]">
                    <span className="text-lg font-black text-slate-800">{displayedCourses.length}</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Results</span>
                </div>
            </div>

            {displayedCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayedCourses.map((course) => (
                        <div key={course._id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:border-indigo-200 hover:shadow-xl transition-all group text-left">
                            <div className="h-48 bg-slate-900 relative overflow-hidden flex items-center justify-center">
                                <span className="text-white text-9xl font-black opacity-5 group-hover:opacity-10 transition-opacity select-none">{course.title.charAt(0)}</span>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/10 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border border-white/20">
                                        {course.category}
                                    </span>
                                </div>
                                <div className="absolute bottom-4 right-4 capitalize bg-indigo-600 text-white text-[8px] font-black px-3 py-1.5 rounded-lg tracking-widest">
                                    {course.level}
                                </div>
                            </div>

                            <div className="p-7 flex-1 flex flex-col">
                                <h3 className="text-lg font-black text-slate-800 leading-tight mb-3 uppercase tracking-tight line-clamp-2">
                                    {course.title}
                                </h3>
                                <p className="text-slate-400 text-xs leading-relaxed font-bold mb-8 line-clamp-3">
                                    {course.description}
                                </p>

                                <div className="mt-auto space-y-6">
                                    <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100">
                                        <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black text-xs">
                                            {course.instructor?.name?.charAt(0) || '?'}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Lead Trainer</span>
                                            <span className="text-xs text-slate-800 font-black">{course.instructor?.name || 'Academic Dept'}</span>
                                        </div>
                                    </div>

                                    {activeTab === 'my-courses' ? (
                                        <Link
                                            to={`/student/courses/${course._id}`}
                                            className="block w-full text-center py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-100"
                                        >
                                            Continue Learning
                                        </Link>
                                    ) : (
                                        <button
                                            onClick={() => handleEnroll(course._id)}
                                            disabled={isEnrolled(course._id)}
                                            className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isEnrolled(course._id)
                                                    ? 'bg-emerald-50 text-emerald-600 cursor-not-allowed border border-emerald-100'
                                                    : 'bg-indigo-600 text-white hover:bg-slate-900 shadow-lg shadow-indigo-100'
                                                }`}
                                        >
                                            {isEnrolled(course._id) ? 'Already Enrolled' : 'Assign to Profile'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168 0.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332 0.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332 0.477-4.5 1.253" />
                        </svg>
                    </div>
                    <h3 className="text-slate-800 font-black uppercase tracking-tight mb-2">Matrix Void</h3>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest opacity-60">No matching educational programs found</p>
                </div>
            )}
        </div>
    );
};

export default StudentCourses;
