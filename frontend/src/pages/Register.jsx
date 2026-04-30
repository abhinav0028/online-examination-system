import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/student');
    } catch (err) {
      setError(err || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: 'Full Name', id: 'name', type: 'text', value: name, setter: setName, icon: User, placeholder: 'John Doe' },
    { label: 'Email address', id: 'email', type: 'email', value: email, setter: setEmail, icon: Mail, placeholder: 'you@example.com' },
    { label: 'Password', id: 'password', type: 'password', value: password, setter: setPassword, icon: Lock, placeholder: '••••••••', min: 6 },
    { label: 'Confirm Password', id: 'confirmPassword', type: 'password', value: confirmPassword, setter: setConfirmPassword, icon: Lock, placeholder: '••••••••', min: 6 },
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center p-6 py-12">
      {/* Ambient Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[600px] h-[600px] pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full bg-[#60B1FF] blur-[200px] opacity-35" />
        <div className="absolute top-[20%] left-[20%] w-[70%] h-[70%] rounded-full bg-[#319AFF] blur-[150px] opacity-25" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-nav p-10">
          {/* Icon */}
          <div className="flex justify-center mb-7">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md"
              style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 4px 4px rgba(255,255,255,0.3), 0 8px 20px rgba(0,132,255,0.25)' }}>
              <UserPlus size={26} />
            </div>
          </div>

          <h1 className="font-fustat font-bold text-[32px] text-center text-[#0A0A0A] leading-tight tracking-tight mb-1">
            Create account
          </h1>
          <p className="text-center text-[#4A4A4A] text-sm mb-8">Join ExamPortal today — it's free</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-5 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ label, id, type, value, setter, icon: Icon, placeholder, min }) => (
              <div key={id}>
                <label className="block text-sm font-medium text-[#4A4A4A] mb-1.5">{label}</label>
                <div className="relative">
                  <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={type}
                    id={id}
                    value={value}
                    onChange={e => setter(e.target.value)}
                    required
                    minLength={min}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2.5 border border-black/10 rounded-xl text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none transition-all bg-white/70"
                    onFocus={e => e.target.style.borderColor = 'rgba(0,132,255,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                  />
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm mt-2 transition-all hover:brightness-110 hover:scale-[1.01] disabled:opacity-60"
              style={{ background: 'rgba(0,132,255,0.85)', boxShadow: 'inset 0px 4px 4px rgba(255,255,255,0.3)' }}
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#4A4A4A] mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold transition-colors" style={{ color: 'rgba(0,132,255,0.9)' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
