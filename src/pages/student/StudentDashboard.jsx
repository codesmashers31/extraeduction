import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/student/stats');
                setStats(data);
            } catch (err) {
                console.error('Failed to fetch stats', err);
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

    return (
        <div className="animate-in fade-in duration-500 text-left">
            <div className="mb-8">
                <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">
                    Welcome back, {user?.name.split(' ')[0]}
                </h1>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1 opacity-60">Neural Interface Status: Active</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-xl group">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">📚</div>
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Curriculums</h3>
                    </div>
                    <p className="text-4xl font-black text-slate-800 tracking-tighter">{stats?.enrolledCount || 0}</p>
                    <p className="text-[9px] text-slate-400 font-black uppercase mt-2 tracking-widest leading-none">Currently Participating</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-xl group">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">⏳</div>
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pending Tasks</h3>
                    </div>
                    <p className="text-4xl font-black text-slate-800 tracking-tighter">{stats?.pendingAssignments || 0}</p>
                    <p className="text-[9px] text-slate-400 font-black uppercase mt-2 tracking-widest leading-none">Submission Required</p>
                </div>

                <div className="bg-slate-900 p-6 rounded-2xl shadow-xl shadow-slate-200 relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:rotate-12 transition-transform">🏆</div>
                            <h3 className="text-[10px] font-black text-white/50 uppercase tracking-widest">Global Status</h3>
                        </div>
                        <p className="text-2xl font-black text-white tracking-tight uppercase italic">{stats?.achievement || 'Active Learner'}</p>
                        <p className="text-[9px] text-white/30 font-black uppercase mt-2 tracking-widest leading-none">Matrix Performance Index</p>
                    </div>
                    <div className="absolute -right-4 -bottom-4 text-9xl font-black text-white opacity-[0.03] select-none">ID</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6 px-2">
                        <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight">Recent Intelligence Updates</h2>
                        <Link to="/student/courses" className="text-[10px] font-black text-indigo-600 hover:text-slate-900 uppercase tracking-widest">Access Matrix</Link>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-indigo-200 transition-all shadow-sm group">
                            <div className="flex items-center gap-5">
                                <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-2xl border border-slate-100 group-hover:bg-indigo-50 transition-colors">⚡</div>
                                <div>
                                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">System Notification</h4>
                                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">
                                        You are currently tracking {stats?.enrolledCount} educational filaments. Explore the catalog for more.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-indigo-50/30 p-8 rounded-3xl border border-indigo-100/50 text-center">
                            <p className="text-indigo-600 text-xs font-black uppercase tracking-widest mb-4">Looking for more challenges?</p>
                            <Link
                                to="/student/courses"
                                className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100"
                            >
                                Browse Global Catalog
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight px-2">Navigation Node</h2>
                    <div className="space-y-3">
                        <Link to="/student/courses" className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-5 hover:shadow-xl transition-all shadow-sm group">
                            <span className="text-3xl group-hover:scale-110 transition-transform">🎥</span>
                            <div className="flex flex-col">
                                <span className="text-sm font-black text-slate-800 uppercase tracking-tight">Neural Classroom</span>
                                <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest leading-none mt-1">Access Materials</span>
                            </div>
                        </Link>
                        <Link to="/student/progress" className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-5 hover:shadow-xl transition-all shadow-sm group">
                            <span className="text-3xl group-hover:scale-110 transition-transform">📈</span>
                            <div className="flex flex-col">
                                <span className="text-sm font-black text-slate-800 uppercase tracking-tight">Biometric Progress</span>
                                <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest leading-none mt-1">Track Metrics</span>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
