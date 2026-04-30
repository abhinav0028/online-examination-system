import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { PlayCircle, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

const StudentDashboard = () => {
  const [tests, setTests] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const [testsRes, resultsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/tests', config),
          axios.get('http://localhost:5000/api/results/myresults', config)
        ]);
        setTests(testsRes.data);
        setResults(resultsRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.token]);

  const hasTakenTest = (testId) => results.some(r => r.testId?._id === testId);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-[#4A4A4A] text-sm">Loading exams…</div>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-fustat font-bold text-3xl text-[#0A0A0A] tracking-tight">Available Exams</h1>
        <p className="text-[#4A4A4A] text-sm mt-1">Select an exam below to get started</p>
      </div>

      {/* Exam Grid */}
      {tests.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center py-20 text-center rounded-2xl">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: 'rgba(0,132,255,0.1)' }}>
            <PlayCircle size={28} style={{ color: 'rgba(0,132,255,0.9)' }} />
          </div>
          <p className="text-[#0A0A0A] font-semibold">No exams available</p>
          <p className="text-[#888] text-sm mt-1">Check back later for new exams.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {tests.map((test) => {
            const isCompleted = hasTakenTest(test._id);
            return (
              <div
                key={test._id}
                className="glass-card rounded-2xl p-6 flex flex-col border border-black/8 bg-white shadow-sm hover:shadow-md transition-all duration-200"
                style={isCompleted ? { opacity: 0.75 } : {}}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: isCompleted ? 'rgba(16,185,129,0.1)' : 'rgba(0,132,255,0.08)' }}>
                    {isCompleted
                      ? <CheckCircle2 size={20} style={{ color: '#10B981' }} />
                      : <PlayCircle size={20} style={{ color: 'rgba(0,132,255,0.9)' }} />
                    }
                  </div>
                  {isCompleted && (
                    <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Completed</span>
                  )}
                </div>
                <h3 className="font-semibold text-[#0A0A0A] text-base mb-1 leading-snug">{test.title}</h3>
                <p className="text-sm text-[#888] flex items-center gap-1 mb-5">
                  <Clock size={13} /> {test.duration} minutes
                </p>
                <div className="mt-auto">
                  {isCompleted ? (
                    <button disabled className="w-full text-sm py-2.5 rounded-xl border border-green-200 text-green-600 font-medium bg-green-50 cursor-default">
                      Already Submitted
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate(`/student/exam/${test._id}`)}
                      className="w-full flex items-center justify-center gap-2 text-sm py-2.5 rounded-xl text-white font-medium transition-all hover:brightness-110 hover:scale-[1.01]"
                      style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 3px 3px rgba(255,255,255,0.3)' }}
                    >
                      <PlayCircle size={16} /> Start Exam
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Results Section */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-fustat font-bold text-2xl text-[#0A0A0A] tracking-tight">My Recent Results</h2>
      </div>

      {results.length === 0 ? (
        <p className="text-[#888] text-sm">You haven't taken any exams yet.</p>
      ) : (
        <div className="space-y-3">
          {results.map((result) => {
            const percentage = Math.round((result.score / result.totalQuestions) * 100);
            const isPass = percentage >= 40;
            return (
              <div
                key={result._id}
                className="bg-white border border-black/8 rounded-2xl px-6 py-4 flex justify-between items-center shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div>
                  <p className="font-semibold text-[#0A0A0A] text-sm">{result.testId?.title}</p>
                  <p className="text-xs text-[#888] mt-0.5">
                    {new Date(result.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-[#888]">Score</p>
                    <p className="font-bold text-[#0A0A0A]">{result.score}/{result.totalQuestions}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${isPass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                    {percentage}%
                  </span>
                  <button
                    onClick={() => navigate(`/student/result/${result._id}`)}
                    className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-black/10 hover:bg-black/5 transition-colors text-[#0A0A0A]"
                  >
                    Details <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
