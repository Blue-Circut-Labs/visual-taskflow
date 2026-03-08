import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 overflow-hidden">
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white z-10">
        <div className="max-w-md w-full mx-auto space-y-12 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-500/20">
              P
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">ProjectHub</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Welcome back</h1>
            <p className="text-slate-500 font-medium">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <button type="button" className="text-sm font-bold text-indigo-600 hover:text-indigo-700">Forgot password?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input type="checkbox" className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" id="remember" />
              <label htmlFor="remember" className="text-sm font-medium text-slate-600">Keep me logged in for 30 days</label>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2 group"
            >
              Sign in
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-slate-400 font-bold tracking-widest">Or continue with</span></div>
          </div>

          <button className="w-full py-3 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
            <Github className="w-5 h-5" />
            GitHub
          </button>
        </div>
      </div>

      <div className="hidden md:flex flex-1 bg-indigo-600 relative overflow-hidden items-center justify-center p-24">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/30 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 space-y-8 animate-in fade-in zoom-in duration-1000">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/cdfaa4fc-261e-4c7a-8010-9db02c20561b/dashboard-welcome-illustration-429d0f79-1772960927935.webp"
            alt="Project Hub Illustration"
            className="w-full max-w-lg rounded-3xl shadow-2xl border-8 border-indigo-500/50"
          />
          <div className="text-white space-y-4">
            <h2 className="text-4xl font-extrabold leading-tight">Simplify your workflow,<br />amplify your impact.</h2>
            <p className="text-indigo-100 text-lg font-medium opacity-90 max-w-md">Join thousands of teams who manage their projects more effectively with ProjectHub.</p>
          </div>
        </div>
      </div>
    </div>
  );
}