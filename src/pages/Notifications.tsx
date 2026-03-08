import React from 'react';
import { Bell, Check, Clock, User, MessageCircle, AlertCircle, Trash2 } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import { cn } from '../lib/utils';

export function Notifications() {
  const { notifications, markNotificationRead } = useProjectStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'assignment': return <User className="w-5 h-5 text-indigo-600" />;
      case 'comment': return <MessageCircle className="w-5 h-5 text-blue-600" />;
      case 'deadline': return <AlertCircle className="w-5 h-5 text-rose-600" />;
      default: return <Bell className="w-5 h-5 text-slate-600" />;
    }
  };

  const getBg = (type: string) => {
    switch (type) {
      case 'assignment': return 'bg-indigo-50';
      case 'comment': return 'bg-blue-50';
      case 'deadline': return 'bg-rose-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Notifications</h1>
        <p className="text-slate-500">Stay up to date with the latest activity in your projects.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900">All Notifications</span>
            <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {notifications.filter(n => !n.isRead).length} New
            </span>
          </div>
          <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Mark all as read</button>
        </div>

        <div className="divide-y divide-slate-100">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                "p-6 flex items-start gap-4 hover:bg-slate-50 transition-all cursor-pointer relative group",
                !notification.isRead ? "bg-indigo-50/20" : ""
              )}
              onClick={() => markNotificationRead(notification.id)}
            >
              {!notification.isRead && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600" />
              )}
              
              <div className={cn("p-3 rounded-xl flex-shrink-0", getBg(notification.type))}>
                {getIcon(notification.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={cn(
                    "text-sm font-bold truncate pr-4",
                    notification.isRead ? "text-slate-700" : "text-slate-900"
                  )}>
                    {notification.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-medium whitespace-nowrap">
                    <Clock className="w-3.5 h-3.5" />
                    <span>2 hours ago</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed mb-3">{notification.message}</p>
                
                <div className="flex items-center gap-3">
                  <button className="text-[11px] font-bold text-indigo-600 hover:indigo-700 uppercase tracking-wider">
                    View Task
                  </button>
                  <button className="text-[11px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider">
                    Dismiss
                  </button>
                </div>
              </div>

              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}