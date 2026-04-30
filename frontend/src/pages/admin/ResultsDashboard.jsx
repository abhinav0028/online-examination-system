import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { CheckCircle2, XCircle } from 'lucide-react';

const ResultsDashboard = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/results', config);
        setResults(data);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [user.token]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-fustat font-bold text-3xl text-[#0A0A0A] tracking-tight">Student Results</h1>
        <p className="text-sm text-[#4A4A4A] mt-1">Overview of all student exam submissions</p>
      </div>

      {loading ? (
        <p className="text-[#4A4A4A] text-sm">Loading results…</p>
      ) : results.length === 0 ? (
        <div className="bg-white border border-black/8 rounded-2xl p-16 text-center shadow-sm">
          <p className="text-[#0A0A0A] font-semibold">No results yet</p>
          <p className="text-[#888] text-sm mt-1">Results will appear here once students submit exams.</p>
        </div>
      ) : (
        <div className="bg-white border border-black/8 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black/8 bg-gray-50/80">
                <th className="py-4 px-6 text-xs font-bold text-[#888] uppercase tracking-wider">Student</th>
                <th className="py-4 px-6 text-xs font-bold text-[#888] uppercase tracking-wider">Test</th>
                <th className="py-4 px-6 text-xs font-bold text-[#888] uppercase tracking-wider">Score</th>
                <th className="py-4 px-6 text-xs font-bold text-[#888] uppercase tracking-wider">Result</th>
                <th className="py-4 px-6 text-xs font-bold text-[#888] uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {results.map((result) => {
                const percentage = Math.round((result.score / result.totalQuestions) * 100);
                const isPass = percentage >= 40;
                return (
                  <tr key={result._id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <span className="font-medium text-[#0A0A0A] text-sm">{result.userId?.name || 'Unknown'}</span>
                    </td>
                    <td className="py-4 px-6 text-sm text-[#4A4A4A]">{result.testId?.title || 'Deleted Test'}</td>
                    <td className="py-4 px-6 text-sm font-semibold text-[#0A0A0A]">{result.score} / {result.totalQuestions}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                        isPass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                      }`}>
                        {isPass ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                        {percentage}% {isPass ? 'Pass' : 'Fail'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-[#888]">
                      {new Date(result.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ResultsDashboard;
