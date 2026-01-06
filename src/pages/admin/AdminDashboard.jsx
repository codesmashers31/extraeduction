import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        users: { total: 0, students: 0, teachers: 0 },
        courses: 0,
        revenue: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/admin/stats');
                setStats(data);
                setError(null);
            } catch (err) {
                setError('Failed to load dashboard data');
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
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-6 rounded-2xl text-center">
                <p className="font-bold">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-bold"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500">
            <div className="mb-8 text-left">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Admin Dashboard</h2>
                <p className="text-slate-500 text-sm mt-1">System oversight and user management control panel.</p>
            </div>

            {/* Dynamic Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                            <span className="font-bold text-[10px] uppercase tracking-wider">Total Users</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">{stats.users.total}</p>
                    <div className="mt-4 flex gap-3">
                        <div className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                            {stats.users.students} Students
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                            {stats.users.teachers} Teachers
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
                            <span className="font-bold text-[10px] uppercase tracking-wider">Courses</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">
                        {stats.courses < 10 ? `0${stats.courses}` : stats.courses}
                    </p>
                    <p className="text-xs text-slate-400 font-semibold mt-4 uppercase tracking-wider">Active Catalog</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
                            <span className="font-bold text-[10px] uppercase tracking-wider">Financials</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">
                        ${stats.revenue.toLocaleString()}
                    </p>
                    <p className="text-xs text-slate-400 font-semibold mt-4 uppercase tracking-wider">Total Revenue</p>
                </div>
            </div>

            <div className="mt-8 bg-white border border-slate-100 rounded-2xl p-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800 tracking-tight">Recent Activity Monitoring</h3>
                </div>

                {stats.users.total > 0 ? (
                    <div className="p-10 text-center border-2 border-dashed border-slate-50 rounded-2xl">
                        <p className="text-slate-400 text-sm font-medium">System is tracking live data from {stats.users.total} active members.</p>
                    </div>
                ) : (
                    <div className="p-10 text-center border-2 border-dashed border-slate-50 rounded-2xl">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mx-auto mb-4 animate-ping"></div>
                        <p className="text-slate-400 text-sm font-medium">Initializing live data stream...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
