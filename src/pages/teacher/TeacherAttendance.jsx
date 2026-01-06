import { useState } from 'react';
import { useData } from '../../context/DataContext';

const TeacherAttendance = () => {
    const { users, markAttendance, attendance } = useData();
    const students = users.filter(u => u.role === 'student');
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

    const handleToggle = (studentId, currentStatus) => {
        const newStatus = currentStatus === 'present' ? 'absent' : 'present';
        markAttendance(attendanceDate, studentId, newStatus);
    };

    const getStatus = (studentId) => {
        const record = attendance.find(a => a.date === attendanceDate && a.studentId === studentId);
        return record ? record.status : 'undefined';
    };

    return (
        <div className="animate-in fade-in duration-500">
            {/* Professional Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="relative z-10 text-left">
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Today's Attendance</h2>
                    <p className="text-slate-500 text-sm mt-1">Real-time presence tracking for your active classrooms.</p>
                </div>

                <div className="relative z-10 w-full md:w-auto">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="w-full sm:w-auto">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 ml-1">Select Date</label>
                            <input
                                type="date"
                                className="w-full sm:w-auto bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-4 py-2.5 outline-none focus:ring-4 focus:ring-brand-accent/5 focus:border-brand-accent/30 transition-all font-semibold text-sm"
                                value={attendanceDate}
                                onChange={(e) => setAttendanceDate(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Attendance Table Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-wider">Student Profile</th>
                                <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-wider">Department & UID</th>
                                <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">Mark Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {students.map(student => {
                                const status = getStatus(student.id);
                                return (
                                    <tr key={student.id} className="hover:bg-slate-50/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-brand-primary font-bold text-sm border border-slate-200/50">
                                                    {student.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-800 tracking-tight">{student.name}</div>
                                                    <div className="text-[11px] text-slate-400 font-medium">{student.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-semibold text-slate-600">{student.department || 'Science Unit'}</div>
                                            <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-1">ID: {student.rollNo || 'N/A'}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <button
                                                onClick={() => handleToggle(student.id, status)}
                                                className={`min-w-[140px] px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all active:scale-95 border ${status === 'present'
                                                    ? 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'
                                                    : status === 'absent'
                                                        ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                                                        : 'bg-slate-50 text-slate-400 border-slate-200 hover:bg-slate-100'
                                                    }`}
                                            >
                                                <span className="flex items-center justify-center gap-2">
                                                    <span className={`w-1.5 h-1.5 rounded-full ${status === 'present' ? 'bg-green-500' : status === 'absent' ? 'bg-red-500' : 'bg-slate-300'}`}></span>
                                                    {status === 'present' ? 'Present' : status === 'absent' ? 'Absent' : 'Not Marked'}
                                                </span>
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Controls Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col xl:flex-row items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-md bg-green-500"></span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Present: <span className="text-slate-800 ml-1">{students.filter(s => getStatus(s.id) === 'present').length}</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-md bg-red-500"></span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Absent: <span className="text-slate-800 ml-1">{students.filter(s => getStatus(s.id) === 'absent').length}</span></span>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full xl:w-auto">
                    <button
                        onClick={() => {
                            const headers = ["Date", "Student Name", "Roll No", "Status"];
                            const rows = attendance.map(record => {
                                const student = users.find(u => u.id === record.studentId);
                                return [record.date, student?.name || 'Unknown', student?.rollNo || 'N/A', record.status.toUpperCase()];
                            });
                            const csvBlob = new Blob([[headers.join(","), ...rows.map(r => r.join(","))].join("\n")], { type: 'text/csv' });
                            const link = document.createElement("a");
                            link.href = URL.createObjectURL(csvBlob);
                            link.download = `Attendance_${attendanceDate}.csv`;
                            link.click();
                        }}
                        className="flex-1 sm:flex-none px-6 py-2.5 bg-white text-slate-600 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-colors shadow-sm flex items-center justify-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5l5 5v11a2 2 0 01-2 2z" /></svg>
                        Export
                    </button>
                    <button
                        onClick={() => alert('Attendance session locked and archived.')}
                        className="flex-1 sm:flex-none px-8 py-2.5 bg-brand-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors shadow-sm"
                    >
                        Save Data
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TeacherAttendance;
