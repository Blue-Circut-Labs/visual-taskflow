import React from 'react';
import { Mail, Shield, MoreVertical, Search, UserPlus, Filter } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';

export function Team() {
  const { users } = useProjectStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Team Members</h1>
          <p className="text-slate-500">Manage and collaborate with your project team.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 font-semibold">
          <UserPlus className="w-5 h-5" />
          <span>Invite Member</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:max-w-xs group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search members..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users.map((user) => (
          <div key={user.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 p-6 flex flex-col items-center text-center group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            
            <button className="absolute top-4 right-4 p-1.5 text-slate-400 hover:bg-slate-50 rounded-lg">
              <MoreVertical className="w-5 h-5" />
            </button>

            <div className="relative mb-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-inner group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full" />
            </div>

            <h3 className="text-lg font-bold text-slate-900">{user.name}</h3>
            <p className="text-sm text-slate-500 font-medium mb-4">{user.email}</p>

            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Shield className="w-3.5 h-3.5" />
              <span>{user.role}</span>
            </div>

            <div className="flex gap-2 w-full pt-6 border-t border-slate-50">
              <button className="flex-1 py-2 px-4 rounded-lg bg-slate-50 text-slate-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 font-semibold text-sm flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}