import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    UserCircleIcon,
    AcademicCapIcon,
    ShieldCheckIcon,
    EyeIcon,
    EyeSlashIcon,
    EnvelopeIcon,
    LockClosedIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline';

const Login = () => {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [selectedRole, setSelectedRole] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const roleData = {
        student: {
            name: 'Student',
            email: 'student1@edu.com',
            role: 'student',
            icon: UserCircleIcon,
            color: 'bg-emerald-500',
            bg: 'bg-emerald-50'
        },
        teacher: {
            name: 'Teacher',
            email: 'teacher@edu.com',
            role: 'teacher',
            icon: AcademicCapIcon,
            color: 'bg-blue-500',
            bg: 'bg-blue-50'
        },
        admin: {
            name: 'Admin',
            email: 'admin@edu.com',
            role: 'admin',
            icon: ShieldCheckIcon,
            color: 'bg-purple-500',
            bg: 'bg-purple-50'
        }
    };

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') navigate('/admin');
            else if (user.role === 'teacher') navigate('/teacher');
            else if (user.role === 'student') navigate('/student');
        }
    }, [user, navigate]);

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        setError('');
        if (roleData[role]) {
            setFormData(prev => ({
                ...prev,
                email: roleData[role].email,
                password: 'password123'
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedRole) {
            setError('Please select your role');
            return;
        }

        setIsLoading(true);
        setError('');

        const result = await login(formData.email, formData.password);

        if (!result.success) {
            setError(result.message);
            setIsLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            <div className="w-full max-w-[400px]">
                {/* Logo Section */}
                {/* <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200 mb-4 transition-transform hover:scale-105 duration-300">
                        <AcademicCapIcon className="w-7 h-7 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome to EduMatrix</h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">Simplify your learning experience</p>

                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                    <div className="p-8">
                        {/* Role Selection - Compact */}
                        <div className="mb-6">
                            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Account Type</label>
                            <div className="grid grid-cols-3 gap-3">
                                {Object.entries(roleData).map(([role, data]) => {
                                    const Icon = data.icon;
                                    const isSelected = selectedRole === role;
                                    return (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => handleRoleSelect(role)}
                                            className={`relative flex flex-col items-center p-3 rounded-2xl border transition-all duration-300 ${isSelected
                                                ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                                                : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200 hover:shadow-sm'
                                                }`}
                                        >
                                            <div className={`p-1.5 rounded-lg mb-1.5 transition-all ${isSelected ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400 shadow-sm'}`}>
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <span className={`text-[10px] font-bold uppercase tracking-tight ${isSelected ? 'text-indigo-700' : 'text-slate-500'}`}>
                                                {role}
                                            </span>
                                            {isSelected && (
                                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-600 rounded-full border-2 border-white flex items-center justify-center">
                                                    <div className="w-1 h-1 bg-white rounded-full"></div>
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Error Alert */}
                        {error && (
                            <div className="mb-5 p-3.5 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold rounded-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                                <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse"></span>
                                {error}
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-3.5">
                                <div className="group">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                            <EnvelopeIcon className="h-5 w-5" />
                                        </div>
                                        <input
                                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 focus:bg-white transition-all font-medium"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="Email address"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="group">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                            <LockClosedIcon className="h-5 w-5" />
                                        </div>
                                        <input
                                            className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 focus:bg-white transition-all font-medium"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            placeholder="Password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-indigo-600 transition-colors"
                                        >
                                            {showPassword ? (
                                                <EyeSlashIcon className="h-5 w-5" />
                                            ) : (
                                                <EyeIcon className="h-5 w-5" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between px-1">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        name="rememberMe"
                                        checked={formData.rememberMe}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 transition-all cursor-pointer"
                                    />
                                    <span className="text-xs font-bold text-slate-500 group-hover:text-slate-800 transition-colors">Remember me</span>
                                </label>
                                <button type="button" className="text-xs text-indigo-600 hover:text-indigo-700 font-bold transition-all">Forgot password?</button>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 text-sm shadow-lg ${selectedRole
                                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 active:scale-[0.98]'
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                                    } ${isLoading ? 'opacity-90' : ''}`}
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Sign In...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <ArrowRightIcon className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="px-8 pb-6 text-center border-t border-slate-50 bg-slate-50/40 py-4">
                        <p className="text-[11px] text-slate-400 font-semibold tracking-wide uppercase">
                            Premium Access Only
                        </p>
                    </div>
                </div>

                {/* <div className="mt-8 text-center">
                    <p className="text-xs text-slate-400 font-medium tracking-tight">
                        Powered by EduMatrix Architecture • v4.2
                    </p>
                </div> */}
            </div>
        </div>
    );
};

export default Login;