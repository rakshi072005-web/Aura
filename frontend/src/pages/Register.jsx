import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ArrowRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = new URLSearchParams(location.search).get('redirect') || '/';

  useEffect(() => {
    if (user) {
      navigate(redirectPath);
    }
  }, [user, navigate, redirectPath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      return setError('Please fill in all requested fields');
    }
    if (password.length < 6) {
      return setError('Password must consist of at least 6 characters');
    }
    if (password !== confirmPassword) {
      return setError('Confirmation passwords do not match');
    }
    
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
    } catch (err) {
      setError(err.message || 'Registration failed. User may already exist.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-slate-50/50 dark:bg-luxury-darkBg/30">
      <div class="w-full max-w-md bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-3xl shadow-2xl p-8 animate-slide-up">
        
        {/* Title */}
        <div class="text-center mb-8">
          <h2 class="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-brand-500 to-luxury-gold bg-clip-text text-transparent">
            Create Account
          </h2>
          <p class="text-xs text-slate-400 mt-2">Join Aura and start customized lifestyle shopping</p>
        </div>

        {error && (
          <div class="mb-5 p-3.5 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-500">
            {error}
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSubmit} class="space-y-4">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Name</label>
            <div class="relative">
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                class="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
              />
              <User class="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
            <div class="relative">
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                class="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
              />
              <Mail class="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Password</label>
            <div class="relative">
              <input
                type="password"
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                class="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
              />
              <Lock class="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Confirm Password</label>
            <div class="relative">
              <input
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                class="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
              />
              <Lock class="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            class="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-98 font-bold text-xs text-white transition-all duration-300 flex items-center justify-center gap-2 mt-6 shadow-glow"
          >
            {loading ? (
              <span class="animate-spin rounded-full h-4.5 w-4.5 border-t-2 border-white"></span>
            ) : (
              <>
                <UserPlus class="h-4.5 w-4.5" />
                <span>Create New Account</span>
              </>
            )}
          </button>
        </form>

        {/* Switch to login redirect */}
        <div class="mt-6 text-center text-xs border-t border-slate-200/50 dark:border-white/5 pt-4">
          <span class="text-slate-400">Already registered? </span>
          <Link to={`/login?redirect=${encodeURIComponent(redirectPath)}`} class="font-bold text-brand-500 hover:underline">
            Secure Sign In <ArrowRight class="inline h-3.5 w-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Register;
