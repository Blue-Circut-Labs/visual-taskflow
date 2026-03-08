import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, CheckCircle, Clock, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';

const data = [
  { name: 'Mon', completed: 12, pending: 8 },
  { name: 'Tue', completed: 19, pending: 5 },
  { name: 'Wed', completed: 15, pending: 12 },
  { name: 'Thu', completed: 22, pending: 7 },
  { name: 'Fri', completed: 30, pending: 10 },
  { name: 'Sat', completed: 10, pending: 4 },
  { name: 'Sun', completed: 5, pending: 2 },
];

const pieData = [
  { name: 'Todo', value: 400, color: '#6366f1' },
  { name: 'In Progress', value: 300, color: '#f59e0b' },
  { name: 'Review', value: 300, color: '#8b5cf6' },
  { name: 'Done', value: 200, color: '#10b981' },
];

export function Dashboard() {
  const { projects, tasks } = useProjectStore();

  const stats = [
    { label: 'Active Projects', value: projects.length, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Tasks Completed', value: tasks.filter(t => t.status === 'done').length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending Tasks', value: tasks.filter(t => t.status !== 'done').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Overdue Tasks', value: 2, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back! Here's what's happening with your projects today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4 transition-transform hover:scale-[1.02]">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                <span className="text-xs font-semibold text-green-600 flex items-center">
                  <ArrowUpRight className="w-3 h-3" />
                  +12%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Weekly Performance</h3>
              <p className="text-sm text-slate-500">Task completion overview for the last 7 days.</p>
            </div>
            <select className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '20px' }} />
                <Bar dataKey="completed" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} name="Completed" />
                <Bar dataKey="pending" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={20} name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Task Distribution</h3>
          <p className="text-sm text-slate-500 mb-8">Breakdown by current status.</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{(item.value / 1200 * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Recent Projects</h3>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">View all</button>
        </div>
        <div className="divide-y divide-slate-100">
          {projects.slice(0, 3).map((project) => (
            <div key={project.id} className="p-6 flex items-center gap-6 hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-lg">
                {project.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-slate-900">{project.name}</h4>
                <p className="text-xs text-slate-500 line-clamp-1">{project.description}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-600">{project.progress}% complete</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}