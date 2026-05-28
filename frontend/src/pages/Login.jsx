import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight, ShieldCheck, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already logged in
  const redirectPath = new URLSearchParams(location.search).get('redirect') || '/';

  useEffect(() => {
    if (user) {
      navigate(redirectPath);
    }
  }, [user, navigate, redirectPath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setError('Please fill in all credential fields');
    }
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  // Quick seed account logins
  const handleQuickLogin = async (type) => {
    setError('');
    setLoading(true);
    try {
      if (type === 'admin') {
        await login('admin@aura.com', 'password123');
      } else {
        await login('john@aura.com', 'password123');
      }
    } catch (err) {
      setError('Seeding connection issue. Double check local emulator.');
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
            Welcome Back
          </h2>
          <p class="text-xs text-slate-400 mt-2">Sign in to resume premium lifestyle shopping</p>
        </div>

        {error && (
          <div class="mb-5 p-3.5 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-500">
            {error}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} class="space-y-4.5">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
            <div class="relative">
              <input
                type="email"
                placeholder="you@example.com"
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
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                <LogIn class="h-4.5 w-4.5" />
                <span>Secure Sign In</span>
              </>
            )}
          </button>
        </form>

        {/* Demo Fast Logins Section */}
        <div class="mt-8 pt-6 border-t border-slate-200/50 dark:border-white/5">
          <p class="text-center text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3.5">
            Demo Portal Quick Sign In
          </p>
          <div class="grid grid-cols-2 gap-3.5">
            <button
              onClick={() => handleQuickLogin('admin')}
              class="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-500 text-[11px] font-bold border border-brand-500/20 active:scale-95 transition-all duration-200"
            >
              <ShieldCheck class="h-4 w-4" />
              <span>Admin Demo</span>
            </button>
            <button
              onClick={() => handleQuickLogin('customer')}
              class="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-luxury-gold/10 hover:bg-luxury-gold/20 text-luxury-gold text-[11px] font-bold border border-luxury-gold/20 active:scale-95 transition-all duration-200"
            >
              <User class="h-4 w-4" />
              <span>Customer Demo</span>
            </button>
          </div>
        </div>

        {/* Register Router Redirect */}
        <div class="mt-6 text-center text-xs">
          <span class="text-slate-400">New to Aura Store? </span>
          <Link to={`/register?redirect=${encodeURIComponent(redirectPath)}`} class="font-bold text-brand-500 hover:underline">
            Register Account <ArrowRight class="inline h-3.5 w-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
