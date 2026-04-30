import React, { useState, useEffect, useContext } from 'react';
import { Link, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import CreateTest from './CreateTest';
import ResultsDashboard from './ResultsDashboard';
import Profile from '../Profile';
import { LogOut, BookOpen, Users, PlusCircle, User, ShieldCheck } from 'lucide-react';

const NavLink = ({ to, exact, icon: Icon, label }) => {
  const { pathname } = useLocation();
  const isActive = exact ? pathname === to : pathname.startsWith(to);
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
        isActive ? 'text-white shadow-sm' : 'text-[#4A4A4A] hover:text-[#0A0A0A] hover:bg-black/5'
      }`}
      style={isActive ? { background: 'rgba(0,132,255,0.85)' } : {}}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
};

const AdminLayout = ({ children }) => {
  const { logout, user } = useContext(AuthContext);
  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-[#60B1FF] blur-[180px] opacity-20 pointer-events-none z-0" />

      {/* Sidebar */}
      <aside
        className="w-64 flex-shrink-0 flex flex-col relative z-10 border-r border-black/10"
        style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)' }}
      >
        {/* Brand */}
        <div className="px-6 py-6 border-b border-black/8">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm"
              style={{ background: 'rgba(0,132,255,0.85)' }}>
              <ShieldCheck size={16} />
            </div>
            <span className="font-fustat font-bold text-lg text-[#0A0A0A] tracking-tight">Admin Panel</span>
          </div>
          <p className="text-xs text-[#888] ml-10">{user?.name}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavLink to="/admin" exact icon={BookOpen} label="Manage Tests" />
          <NavLink to="/admin/results" icon={Users} label="Student Results" />
          <NavLink to="/admin/profile" icon={User} label="Profile" />
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-black/8">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto relative z-10 bg-gray-50/60">
        <div className="p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const TestList = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/tests', config);
        setTests(data);
      } catch (error) {
        console.error('Error fetching tests:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTests();
  }, [user.token]);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-fustat font-bold text-3xl text-[#0A0A0A] tracking-tight">All Tests</h1>
          <p className="text-sm text-[#4A4A4A] mt-1">Manage and create your examination tests</p>
        </div>
        <button
          onClick={() => navigate('/admin/create-test')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:brightness-110 hover:scale-[1.02]"
          style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 4px 4px rgba(255,255,255,0.3)' }}
        >
          <PlusCircle size={16} /> Create New Test
        </button>
      </div>

      {loading ? (
        <p className="text-[#4A4A4A] text-sm">Loading tests…</p>
      ) : tests.length === 0 ? (
        <div className="bg-white border border-black/8 rounded-2xl p-16 text-center shadow-sm">
          <p className="text-[#0A0A0A] font-semibold">No tests yet</p>
          <p className="text-[#888] text-sm mt-1">Create your first exam to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tests.map((test) => (
            <div key={test._id} className="bg-white border border-black/8 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(0,132,255,0.08)' }}>
                <BookOpen size={20} style={{ color: 'rgba(0,132,255,0.9)' }} />
              </div>
              <h3 className="font-semibold text-[#0A0A0A] text-base mb-1">{test.title}</h3>
              <p className="text-sm text-[#888] mb-5">Duration: {test.duration} mins · {test.questions?.length || 0} questions</p>
              <div className="mt-auto">
                <button
                  onClick={() => navigate(`/admin/create-test/${test._id}`)}
                  className="w-full text-sm py-2.5 rounded-xl border border-black/10 font-medium text-[#0A0A0A] hover:bg-black/5 transition-colors"
                >
                  Edit Test
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => (
  <AdminLayout>
    <Routes>
      <Route path="/" element={<TestList />} />
      <Route path="/create-test" element={<CreateTest />} />
      <Route path="/create-test/:id" element={<CreateTest />} />
      <Route path="/results" element={<ResultsDashboard />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  </AdminLayout>
);

export default AdminDashboard;
