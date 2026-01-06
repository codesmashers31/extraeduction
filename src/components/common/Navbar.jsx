import { useAuth } from '../../context/AuthContext';
import {
    Bars3Icon,
    BellIcon,
    ChatBubbleLeftEllipsisIcon,
    MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { useLocation } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
    const { user } = useAuth();
    const location = useLocation();

    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('users')) return 'User Management';
        if (path.includes('courses')) return 'Courses';
        if (path.includes('assignments')) return 'Assignments';
        if (path.includes('attendance')) return 'Attendance';
        if (path.includes('students')) return 'Students';
        if (path.includes('progress')) return 'Performance';
        return 'Overview';
    };

    return (
        <div className="flex items-center justify-between h-16 bg-white border-b border-slate-200 px-6 sticky top-0 z-20">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="p-2 rounded-lg md:hidden text-slate-500 hover:bg-slate-100 transition-colors"
                >
                    <Bars3Icon className="h-5 w-5" />
                </button>

                <div className="hidden md:block">
                    <h2 className="text-lg font-bold text-slate-800 tracking-tight">
                        {getPageTitle()}
                    </h2>
                </div>
            </div>

            <div className="flex items-center gap-6">
                {/* Simplified Search */}
                <div className="hidden lg:flex items-center relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-64 pl-10 pr-4 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-700 focus:bg-white focus:ring-2 focus:ring-brand-accent/20 outline-none border border-transparent focus:border-brand-accent/30 transition-all"
                    />
                    <MagnifyingGlassIcon className="h-4 w-4 text-slate-400 absolute left-3" />
                </div>

                <div className="flex items-center gap-1">
                    <button className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors relative">
                        <BellIcon className="h-5 w-5" />
                        <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-brand-danger rounded-full border border-white"></span>
                    </button>
                    <button className="hidden sm:block p-2 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors">
                        <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />
                    </button>
                </div>

                <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

                <div className="flex items-center gap-3">
                    <div className="text-right hidden xl:block">
                        <div className="text-sm font-bold text-slate-800 leading-none">{user?.name}</div>
                        <div className="text-[11px] text-slate-400 font-semibold mt-1 capitalize">{user?.role}</div>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-brand-primary text-white flex items-center justify-center font-bold text-sm shadow-sm">
                        {user?.name?.charAt(0)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
