import { useState, useEffect } from 'react';
import api from '../../utils/api';

const TeacherDashboard = () => {
    const [stats, setStats] = useState({
        courses: 0,
        students: 0,
        pendingReviews: 0,
        engagement: [0, 0, 0, 0, 0, 0, 0]
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/teacher/stats');
                setStats(data);
                setError(null);
            } catch (err) {
                setError('Failed to load analytical data');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-10 h-10 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-8 rounded-2xl text-center">
                <p className="font-bold text-lg">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 px-6 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest"
                >
                    Retry Initialization
                </button>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Teacher Dashboard</h2>
                <p className="text-slate-500 text-sm mt-1">Manage your academic workflows and student interactions in real-time.</p>
            </div>

            {/* Dynamic Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                            <span className="font-bold text-[10px] uppercase tracking-widest">Modules</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">
                        {stats.courses < 10 ? `0${stats.courses}` : stats.courses}
                    </p>
                    <p className="text-xs text-slate-400 font-bold mt-4 uppercase tracking-wider">Active Curriculum</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
                            <span className="font-bold text-[10px] uppercase tracking-widest">Reviews</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">
                        {stats.pendingReviews < 10 ? `0${stats.pendingReviews}` : stats.pendingReviews}
                    </p>
                    <p className="text-xs text-slate-400 font-bold mt-4 uppercase tracking-wider">Pending Submissions</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
                            <span className="font-bold text-[10px] uppercase tracking-widest">Enrolled</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">{stats.students}</p>
                    <p className="text-xs text-slate-400 font-bold mt-4 uppercase tracking-wider">Active Members</p>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Engagement Chart Section */}
                <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
                    <div className="mb-6 flex justify-between items-start">
                        <div>
                            <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Classroom Engagement</h4>
                            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">Weekly Performance Analytics</p>
                        </div>
                        <div className="px-3 py-1 bg-slate-50 rounded-full border border-slate-100 text-[10px] font-bold text-slate-500 uppercase">Live</div>
                    </div>
                    <div className="h-40 flex items-end gap-3 px-2">
                        {stats.engagement.map((h, i) => (
                            <div key={i} className="flex-1 bg-slate-50 rounded-t-xl relative group overflow-hidden">
                                <div
                                    style={{ height: `${h}%` }}
                                    className="bg-indigo-600 rounded-t-xl transition-all duration-700 ease-out group-hover:bg-indigo-500"
                                ></div>
                                {h > 0 && (
                                    <div className="absolute top-0 left-0 w-full text-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-[8px] font-black p-1">
                                        {h}%
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 px-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                            <span key={d} className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{d}</span>
                        ))}
                    </div>
                </div>

                {/* Status Alerts Section */}
                <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
                    <div className="mb-6">
                        <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">System Status</h4>
                        <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">Real-time Service Monitoring</p>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-start gap-4 transition-all hover:bg-white hover:shadow-sm">
                            <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 mt-1.5 flex-shrink-0 animate-pulse"></div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 tracking-tight">Cloud Content Sync</p>
                                <p className="text-[11px] text-slate-500 mt-1 font-medium italic">Synchronizing 0{stats.courses} course modules with edge CDN...</p>
                            </div>
                        </div>
                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-start gap-4 transition-all hover:bg-white hover:shadow-sm">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 tracking-tight">Member Database</p>
                                <p className="text-[11px] text-slate-500 mt-1 font-medium">Tracking {stats.students} active student learning paths.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
