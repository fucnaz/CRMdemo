import React, { useState } from 'react';
import { Sparkles, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

export default function Login({ users, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('Credenciales inválidas. Por favor, intenta de nuevo.');
    }
  };

  const handleQuickLogin = (roleEmail, rolePassword) => {
    const user = users.find(u => u.email === roleEmail && u.password === rolePassword);
    if (user) {
      onLogin(user);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex bg-gradient-to-tr from-blue-600 to-indigo-500 p-3.5 rounded-2xl text-white shadow-xl shadow-blue-500/20">
            <Sparkles className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              CRMCode
            </h1>
            <p className="text-sm text-slate-400 mt-1">Inicia sesión para acceder al panel administrativo</p>
          </div>
        </div>

        {/* Login Card */}
        <div className="glass-panel p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3.5 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="admin@crmcode.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  className="w-full bg-slate-800/80 border border-slate-700/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  className="w-full bg-slate-800/80 border border-slate-700/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              <LogIn className="h-4.5 w-4.5" />
              <span>Entrar al Sistema</span>
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="border-t border-slate-800/80 pt-6 mt-6">
            <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center mb-3">Acceso Rápido de Prueba</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('supervisor@crmcode.com', 'super123')}
                className="py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-[10px] font-bold text-slate-300 border border-slate-700/40 transition-colors"
              >
                Supervisor
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('vendedor@crmcode.com', 'vendedor123')}
                className="py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-[10px] font-bold text-slate-300 border border-slate-700/40 transition-colors"
              >
                Vendedor
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
