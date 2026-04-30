import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { PlusCircle, Trash2, Save, CheckCircle2 } from 'lucide-react';

const CreateTest = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState({ questionText: '', options: ['', '', '', ''], correctAnswer: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchTest = async () => {
        try {
          const config = { headers: { Authorization: `Bearer ${user.token}` } };
          const { data } = await axios.get(`http://localhost:5000/api/tests/${id}`, config);
          setTitle(data.title);
          setDuration(data.duration.toString());
          setQuestions(data.questions || []);
        } catch (error) {
          console.error('Error fetching test:', error);
        }
      };
      fetchTest();
    }
  }, [id, user.token]);

  const handleSaveTest = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const payload = { title, duration: Number(duration) };
      if (id) {
        await axios.put(`http://localhost:5000/api/tests/${id}`, payload, config);
        alert('Test updated successfully');
      } else {
        const { data } = await axios.post(`http://localhost:5000/api/tests`, payload, config);
        navigate(`/admin/create-test/${data._id}`);
      }
    } catch (error) {
      alert('Error saving test');
    } finally {
      setLoading(false);
    }
  };

  const handleAddQuestion = async () => {
    if (!id) return alert('Save the test details first!');
    if (!newQuestion.questionText || newQuestion.options.some(o => !o) || !newQuestion.correctAnswer) {
      return alert('Fill all fields and pick a correct answer.');
    }
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(`http://localhost:5000/api/tests/${id}/questions`, newQuestion, config);
      setQuestions([...questions, data]);
      setNewQuestion({ questionText: '', options: ['', '', '', ''], correctAnswer: '' });
    } catch (error) {
      console.error('Error adding question:', error);
    }
  };

  const handleDeleteQuestion = async (qId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://localhost:5000/api/questions/${qId}`, config);
      setQuestions(questions.filter(q => q._id !== qId));
    } catch (error) {
      console.error('Error deleting question:', error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="font-fustat font-bold text-3xl text-[#0A0A0A] tracking-tight">
          {id ? 'Edit Test' : 'Create New Test'}
        </h1>
        <p className="text-sm text-[#4A4A4A] mt-1">
          {id ? 'Update test details and manage questions below.' : 'Set up your test details to get started.'}
        </p>
      </div>

      {/* Test Details */}
      <div className="bg-white border border-black/8 rounded-2xl p-7 shadow-sm mb-6">
        <h3 className="font-semibold text-[#0A0A0A] mb-5 pb-4 border-b border-black/8">Test Details</h3>
        <form onSubmit={handleSaveTest} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#4A4A4A] mb-1.5">Test Title</label>
            <input
              className="w-full border border-black/10 rounded-xl px-4 py-2.5 text-[#0A0A0A] text-sm placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
              style={{ focusRingColor: 'rgba(0,132,255,0.3)' }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,132,255,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              placeholder="e.g. Midterm Mathematics"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#4A4A4A] mb-1.5">Duration (minutes)</label>
            <input
              type="number"
              className="w-full border border-black/10 rounded-xl px-4 py-2.5 text-[#0A0A0A] text-sm placeholder-gray-400 focus:outline-none transition-all"
              onFocus={e => e.target.style.borderColor = 'rgba(0,132,255,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
              value={duration}
              onChange={e => setDuration(e.target.value)}
              required min="1"
              placeholder="e.g. 60"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
            style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 3px 3px rgba(255,255,255,0.25)' }}
          >
            <Save size={16} />
            {id ? 'Update Details' : 'Save & Continue'}
          </button>
        </form>
      </div>

      {/* Add Question Panel */}
      {id && (
        <div className="space-y-6">
          <div className="bg-white border border-black/8 rounded-2xl p-7 shadow-sm"
            style={{ borderLeft: '3px solid rgba(0,132,255,0.5)' }}>
            <h3 className="font-semibold text-[#0A0A0A] mb-5 pb-4 border-b border-black/8">Add New Question</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#4A4A4A] mb-1.5">Question Text</label>
                <input
                  className="w-full border border-black/10 rounded-xl px-4 py-2.5 text-[#0A0A0A] text-sm placeholder-gray-400 focus:outline-none transition-all"
                  onFocus={e => e.target.style.borderColor = 'rgba(0,132,255,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                  value={newQuestion.questionText}
                  onChange={e => setNewQuestion({ ...newQuestion, questionText: e.target.value })}
                  placeholder="What is 2 + 2?"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {newQuestion.options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => opt && setNewQuestion({ ...newQuestion, correctAnswer: opt })}
                      className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                        newQuestion.correctAnswer === opt && opt ? 'border-blue-500' : 'border-gray-300'
                      }`}
                      style={newQuestion.correctAnswer === opt && opt ? { borderColor: 'rgba(0,132,255,0.85)' } : {}}
                    >
                      {newQuestion.correctAnswer === opt && opt && (
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(0,132,255,0.85)' }} />
                      )}
                    </button>
                    <input
                      className="flex-1 border border-black/10 rounded-xl px-4 py-2 text-[#0A0A0A] text-sm placeholder-gray-400 focus:outline-none transition-all"
                      onFocus={e => e.target.style.borderColor = 'rgba(0,132,255,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={e => {
                        const opts = [...newQuestion.options];
                        opts[idx] = e.target.value;
                        setNewQuestion({ ...newQuestion, options: opts });
                      }}
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#888]">Click the circle next to an option to mark it as the correct answer.</p>
              <button
                onClick={handleAddQuestion}
                className="w-full flex justify-center items-center gap-2 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:brightness-110"
                style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 3px 3px rgba(255,255,255,0.25)' }}
              >
                <PlusCircle size={16} /> Add Question to Test
              </button>
            </div>
          </div>

          {/* Existing Questions */}
          <div>
            <h3 className="font-fustat font-bold text-xl text-[#0A0A0A] mb-4">Added Questions ({questions.length})</h3>
            <div className="space-y-3">
              {questions.map((q, idx) => (
                <div key={q._id} className="bg-white border border-black/8 rounded-2xl p-5 shadow-sm relative">
                  <button
                    onClick={() => handleDeleteQuestion(q._id)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-[#888] hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                  <p className="font-medium text-[#0A0A0A] text-sm pr-10 mb-3">
                    <span className="font-bold mr-2" style={{ color: 'rgba(0,132,255,0.9)' }}>Q{idx + 1}.</span>
                    {q.questionText}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs border ${
                          q.correctAnswer === opt
                            ? 'border-green-200 bg-green-50 text-green-700 font-semibold'
                            : 'border-black/8 text-[#4A4A4A]'
                        }`}
                      >
                        {q.correctAnswer === opt && <CheckCircle2 size={12} className="text-green-600 flex-shrink-0" />}
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateTest;
