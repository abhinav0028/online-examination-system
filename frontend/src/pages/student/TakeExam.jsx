import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { AlertTriangle, Clock, BookOpen, ChevronLeft, ChevronRight, Send } from 'lucide-react';

const TakeExam = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(null);
  const [warnings, setWarnings] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get(`http://localhost:5000/api/tests/${id}`, config);
        setTest(data);
        setTimeLeft(data.duration * 60);
      } catch (error) {
        console.error('Error fetching test:', error);
        alert('Could not load exam.');
        navigate('/student');
      } finally {
        setLoading(false);
      }
    };
    fetchTest();
  }, [id, user.token, navigate]);

  useEffect(() => {
    if (!started) return;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setWarnings(w => {
          const n = w + 1;
          alert(`WARNING: Tab switch detected! Warning ${n}/3.`);
          if (n >= 3) submitExam(true);
          return n;
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [started]); // eslint-disable-line

  useEffect(() => {
    if (!started || timeLeft === null || timeLeft <= 0) {
      if (timeLeft === 0 && started) submitExam(true);
      return;
    }
    timerRef.current = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [started, timeLeft]); // eslint-disable-line

  const submitExam = async (auto = false) => {
    if (!auto && !window.confirm('Are you sure you want to submit?')) return;
    clearInterval(timerRef.current);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(`http://localhost:5000/api/results`, {
        testId: id,
        answers: answers.filter(a => a != null)
      }, config);
      navigate(`/student/result/${data._id}`);
    } catch (error) {
      alert('Error submitting exam.');
    }
  };

  const handleOptionSelect = (qId, option) => {
    const updated = [...answers];
    const idx = updated.findIndex(a => a && a.questionId === qId);
    if (idx >= 0) updated[idx] = { questionId: qId, selectedOption: option };
    else updated.push({ questionId: qId, selectedOption: option });
    setAnswers(updated);
  };

  const formatTime = (s) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  if (loading) return <div className="flex items-center justify-center h-64 text-[#4A4A4A] text-sm">Loading exam…</div>;
  if (!test) return <div className="text-[#4A4A4A]">Test not found.</div>;

  // Pre-start screen
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto pt-8">
        <div className="bg-white border border-black/8 rounded-2xl shadow-sm p-10 text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(0,132,255,0.08)' }}>
            <BookOpen size={32} style={{ color: 'rgba(0,132,255,0.9)' }} />
          </div>
          <h2 className="font-fustat font-bold text-2xl text-[#0A0A0A] mb-3">{test.title}</h2>
          <div className="flex justify-center gap-8 text-[#4A4A4A] text-sm mb-8">
            <span className="flex items-center gap-1.5"><Clock size={15}/> {test.duration} minutes</span>
            <span className="flex items-center gap-1.5"><BookOpen size={15}/> {test.questions?.length} Questions</span>
          </div>

          <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-5 text-left text-sm mb-8">
            <h4 className="font-bold flex items-center gap-2 mb-3"><AlertTriangle size={16}/> Important Instructions</h4>
            <ul className="space-y-1.5 list-disc pl-5">
              <li>Do not switch tabs. You'll receive 3 warnings before auto-submit.</li>
              <li>Exam auto-submits when timer reaches 00:00.</li>
              <li>Once submitted, you cannot retake this exam.</li>
            </ul>
          </div>

          {!test.questions || test.questions.length === 0 ? (
            <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl p-4 font-medium text-sm">
              This exam has no questions yet.
            </div>
          ) : (
            <button
              onClick={() => setStarted(true)}
              className="w-full py-3.5 rounded-xl text-white font-semibold text-base transition-all hover:brightness-110 hover:scale-[1.01]"
              style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 4px 4px rgba(255,255,255,0.3)' }}
            >
              I Understand, Start Exam
            </button>
          )}
        </div>
      </div>
    );
  }

  const question = test.questions[currentQuestionIndex];
  const isLast = currentQuestionIndex === test.questions.length - 1;
  const currentAnswer = answers.find(a => a && a.questionId === question._id)?.selectedOption || '';
  const isUrgent = timeLeft < 60;
  const isWarning = timeLeft < 300;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Top Bar */}
      <div className="bg-white border border-black/8 rounded-2xl px-6 py-4 flex justify-between items-center shadow-sm mb-6">
        <h2 className="font-semibold text-[#0A0A0A] text-base">{test.title}</h2>
        <div className={`flex items-center gap-2 font-mono font-bold text-lg px-4 py-1.5 rounded-xl ${
          isUrgent ? 'bg-red-100 text-red-600 animate-pulse' : isWarning ? 'bg-amber-100 text-amber-700' : 'bg-blue-50 text-blue-600'
        }`}
          style={!isUrgent && !isWarning ? { background: 'rgba(0,132,255,0.08)', color: 'rgba(0,132,255,0.9)' } : {}}
        >
          <Clock size={18}/> {formatTime(timeLeft)}
        </div>
      </div>

      <div className="flex gap-6">
        {/* Question Navigator */}
        <div className="w-56 flex-shrink-0 hidden lg:block">
          <div className="bg-white border border-black/8 rounded-2xl p-5 shadow-sm">
            <h3 className="font-semibold text-[#0A0A0A] text-sm mb-4 pb-3 border-b border-black/8">Questions</h3>
            <div className="grid grid-cols-4 gap-2">
              {test.questions.map((q, idx) => {
                const attempted = answers.some(a => a && a.questionId === q._id);
                const isCurrent = currentQuestionIndex === idx;
                return (
                  <button
                    key={q._id}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                      isCurrent ? 'text-white shadow' : attempted ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                    style={isCurrent ? { background: 'rgba(0,132,255,0.85)' } : {}}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-5 space-y-2 text-xs text-[#888] pt-4 border-t border-black/8">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-green-200 border border-green-300" /> Answered</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-gray-200" /> Unanswered</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded" style={{ background: 'rgba(0,132,255,0.85)' }}/> Current</div>
            </div>
          </div>
        </div>

        {/* Question Area */}
        <div className="flex-1">
          <div className="bg-white border border-black/8 rounded-2xl p-8 shadow-sm flex flex-col min-h-[500px]">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                style={{ background: 'rgba(0,132,255,0.08)', color: 'rgba(0,132,255,0.9)' }}>
                Question {currentQuestionIndex + 1} of {test.questions.length}
              </span>
              <h3 className="text-lg font-medium text-[#0A0A0A] mt-4 leading-relaxed">{question.questionText}</h3>
            </div>

            <div className="space-y-3 flex-1">
              {question.options.map((opt, idx) => {
                const selected = currentAnswer === opt;
                return (
                  <label
                    key={idx}
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all ${
                      selected ? 'border-blue-300 shadow-sm' : 'border-black/8 hover:border-black/20 hover:bg-gray-50/50'
                    }`}
                    style={selected ? { background: 'rgba(0,132,255,0.06)', borderColor: 'rgba(0,132,255,0.4)' } : {}}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selected ? 'border-blue-500' : 'border-gray-300'
                    }`}
                      style={selected ? { borderColor: 'rgba(0,132,255,0.85)' } : {}}
                    >
                      {selected && <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(0,132,255,0.85)' }} />}
                    </div>
                    <input
                      type="radio"
                      name={`q-${question._id}`}
                      value={opt}
                      checked={selected}
                      onChange={() => handleOptionSelect(question._id, opt)}
                      className="hidden"
                    />
                    <span className="text-[#0A0A0A] text-sm font-medium">{opt}</span>
                  </label>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="mt-8 pt-6 border-t border-black/8 flex justify-between items-center">
              <button
                onClick={() => setCurrentQuestionIndex(p => Math.max(0, p - 1))}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-black/10 text-sm font-medium text-[#0A0A0A] hover:bg-black/5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} /> Previous
              </button>
              {isLast ? (
                <button
                  onClick={() => submitExam(false)}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:brightness-110"
                  style={{ background: '#10B981', boxShadow: 'inset 0px 3px 3px rgba(255,255,255,0.2)' }}
                >
                  <Send size={16} /> Submit Exam
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestionIndex(p => p + 1)}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:brightness-110"
                  style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 3px 3px rgba(255,255,255,0.25)' }}
                >
                  Next <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TakeExam;
