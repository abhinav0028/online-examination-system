import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Mail, Shield, BookOpen, Award } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        if (user.role === 'student') {
          const { data: resultsData } = await axios.get('http://localhost:5000/api/results/myresults', config);
          const chartData = resultsData.map(res => ({
            name: res.testId?.title?.substring(0, 15) || 'Unknown',
            Score: Math.round((res.score / res.totalQuestions) * 100)
          }));
          setData({
            totalExams: resultsData.length,
            averageScore: resultsData.length
              ? Math.round(resultsData.reduce((a, c) => a + (c.score / c.totalQuestions), 0) / resultsData.length * 100)
              : 0,
            chartData
          });
        } else {
          const { data: testsData } = await axios.get('http://localhost:5000/api/tests', config);
          setData({
            totalExams: testsData.length,
            totalQuestions: testsData.reduce((a, c) => a + (c.questions?.length || 0), 0),
            chartData: testsData.map(t => ({ name: t.title?.substring(0, 15), Questions: t.questions?.length || 0 }))
          });
        }
      } catch (error) {
        console.error('Error fetching profile data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchProfileData();
  }, [user]);

  if (loading) return <div className="flex items-center justify-center h-64 text-[#4A4A4A] text-sm">Loading profile…</div>;

  const isStudent = user.role === 'student';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="font-fustat font-bold text-3xl text-[#0A0A0A] tracking-tight">Profile</h1>
        <p className="text-sm text-[#4A4A4A] mt-1">Your account details and performance overview</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-black/8 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(0,132,255,0.08)' }}>
          <User size={40} style={{ color: 'rgba(0,132,255,0.9)' }} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="font-fustat font-bold text-2xl text-[#0A0A0A]">{user.name}</h2>
          <div className="flex flex-col md:flex-row gap-3 md:gap-6 text-sm text-[#4A4A4A] mt-2 justify-center md:justify-start">
            <span className="flex items-center gap-1.5 justify-center"><Mail size={14}/> {user.email}</span>
            <span className="flex items-center gap-1.5 justify-center capitalize"><Shield size={14}/> {user.role}</span>
          </div>
        </div>
        <div className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
          style={{ background: isStudent ? 'rgba(0,132,255,0.08)' : 'rgba(16,185,129,0.1)', color: isStudent ? 'rgba(0,132,255,0.9)' : '#10B981' }}>
          {user.role}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-black/8 rounded-2xl p-6 shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(0,132,255,0.08)' }}>
            <BookOpen size={24} style={{ color: 'rgba(0,132,255,0.9)' }} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#888] uppercase tracking-wider">
              {isStudent ? 'Exams Attempted' : 'Exams Created'}
            </p>
            <p className="text-3xl font-black text-[#0A0A0A] mt-0.5">{data?.totalExams || 0}</p>
          </div>
        </div>
        <div className="bg-white border border-black/8 rounded-2xl p-6 shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(16,185,129,0.1)' }}>
            <Award size={24} style={{ color: '#10B981' }} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#888] uppercase tracking-wider">
              {isStudent ? 'Average Score' : 'Total Questions'}
            </p>
            <p className="text-3xl font-black text-[#0A0A0A] mt-0.5">
              {isStudent ? `${data?.averageScore || 0}%` : (data?.totalQuestions || 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white border border-black/8 rounded-2xl p-8 shadow-sm">
        <h3 className="font-semibold text-[#0A0A0A] mb-6 text-base">
          {isStudent ? 'Performance History' : 'Exams Overview'}
        </h3>
        {!data?.chartData || data.chartData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-[#888] text-sm bg-gray-50/60 rounded-xl">
            {isStudent ? 'No exams attempted yet.' : 'No exams created yet.'}
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[0, isStudent ? 100 : 'auto']} />
                <Tooltip
                  cursor={{ fill: 'rgba(0,132,255,0.04)' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '13px' }}
                />
                <Bar
                  dataKey={isStudent ? 'Score' : 'Questions'}
                  fill="rgba(0,132,255,0.85)"
                  radius={[6, 6, 0, 0]}
                  barSize={36}
                  animationDuration={1200}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
