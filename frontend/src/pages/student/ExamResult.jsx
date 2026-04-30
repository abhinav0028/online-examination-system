import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { CheckCircle2, XCircle, ArrowLeft, Target, Hash, Minus } from 'lucide-react';

const ExamResult = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/results/myresults', config);
        setResult(data.find(r => r._id === id));
      } catch (error) {
        console.error('Error fetching result:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id, user.token]);

  if (loading) return <div className="flex items-center justify-center h-64 text-[#4A4A4A] text-sm">Loading result…</div>;
  if (!result) return <div className="text-[#4A4A4A]">Result not found.</div>;

  const percentage = Math.round((result.score / result.totalQuestions) * 100);
  const isPass = percentage >= 40;
  const wrong = result.totalQuestions - result.score;

  const stats = [
    { label: 'Total Score', value: `${percentage}%`, icon: Target, color: isPass ? '#0084FF' : '#EF4444', bg: isPass ? 'rgba(0,132,255,0.08)' : 'rgba(239,68,68,0.08)' },
    { label: 'Correct', value: result.score, icon: CheckCircle2, color: '#10B981', bg: 'rgba(16,185,129,0.08)' },
    { label: 'Wrong', value: wrong, icon: XCircle, color: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
    { label: 'Total Qs', value: result.totalQuestions, icon: Hash, color: '#6B7280', bg: 'rgba(107,114,128,0.08)' },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/student" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A4A4A] hover:text-[#0A0A0A] mb-8 transition-colors">
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>

      {/* Result Hero */}
      <div className="bg-white border border-black/8 rounded-2xl p-12 text-center shadow-sm mb-6">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${isPass ? '' : ''}`}
          style={{ background: isPass ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)' }}>
          {isPass
            ? <CheckCircle2 size={56} style={{ color: '#10B981' }} />
            : <XCircle size={56} style={{ color: '#EF4444' }} />
          }
        </div>

        <h1 className="font-fustat font-bold text-3xl text-[#0A0A0A] mb-2">
          {isPass ? 'Congratulations! 🎉' : 'Keep Practicing!'}
        </h1>
        <p className="text-[#4A4A4A] text-base">
          You completed <span className="font-semibold text-[#0A0A0A]">{result.testId?.title}</span>
        </p>

        {/* Score Badge */}
        <div className="inline-block mt-6 px-8 py-4 rounded-2xl"
          style={{ background: isPass ? 'rgba(0,132,255,0.08)' : 'rgba(239,68,68,0.08)' }}>
          <p className="text-5xl font-black" style={{ color: isPass ? 'rgba(0,132,255,0.9)' : '#EF4444' }}>{percentage}%</p>
          <p className="text-sm text-[#888] mt-1">{isPass ? 'Passed ✓' : 'Below passing mark'}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white border border-black/8 rounded-2xl p-6 text-center shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: bg }}>
              <Icon size={20} style={{ color }} />
            </div>
            <p className="text-2xl font-black" style={{ color }}>{value}</p>
            <p className="text-xs text-[#888] font-semibold uppercase tracking-wide mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamResult;
