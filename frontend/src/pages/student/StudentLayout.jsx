import React, { useContext } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { LogOut, BookOpen, User, GraduationCap } from 'lucide-react';
import StudentDashboard from './StudentDashboard';
import TakeExam from './TakeExam';
import ExamResult from './ExamResult';
import Profile from '../Profile';

const NavLink = ({ to, icon: Icon, label }) => {
  const { pathname } = useLocation();
  const isActive = pathname === to || (to !== '/student' && pathname.startsWith(to));
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
        isActive
          ? 'text-white shadow-sm'
          : 'text-[#4A4A4A] hover:text-[#0A0A0A] hover:bg-black/5'
      }`}
      style={isActive ? { background: 'rgba(0,132,255,0.85)' } : {}}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
};

const StudentLayout = () => {
  const { logout, user } = useContext(AuthContext);

  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-[#60B1FF] blur-[180px] opacity-25 pointer-events-none z-0" />

      {/* Sidebar */}
      <aside
        className="w-64 flex-shrink-0 hidden md:flex flex-col relative z-10 border-r border-black/10"
        style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)' }}
      >
        {/* Brand */}
        <div className="px-6 py-6 border-b border-black/8">
          <div className="flex items-center gap-2.5 mb-1">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm"
              style={{ background: 'rgba(0,132,255,0.85)' }}
            >
              <GraduationCap size={16} />
            </div>
            <span className="font-fustat font-bold text-lg text-[#0A0A0A] tracking-tight">ExamPortal</span>
          </div>
          <p className="text-xs text-[#888] ml-10">Welcome, {user?.name}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavLink to="/student" icon={BookOpen} label="My Exams" />
          <NavLink to="/student/profile" icon={User} label="Profile" />
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-black/8">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10 bg-gray-50/60">
        <div className="p-8 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<StudentDashboard />} />
            <Route path="/exam/:id" element={<TakeExam />} />
            <Route path="/result/:id" element={<ExamResult />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
