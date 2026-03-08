import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, AlignLeft, Paperclip, MessageSquare, Tag, CheckCircle } from 'lucide-react';
import { Task, User as UserType } from '../types';
import { cn, formatDate } from '../lib/utils';

interface TaskDialogProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  assignee?: UserType;
}

export function TaskDialog({ task, isOpen, onClose, assignee }: TaskDialogProps) {
  if (!task) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-3 h-3 rounded-full",
                  task.priority === 'high' ? "bg-rose-500" : task.priority === 'medium' ? "bg-amber-500" : "bg-blue-500"
                )} />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{task.priority} Priority</span>
              </div>
              <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{task.title}</h2>
                <div className="flex flex-wrap gap-6">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Assignee</p>
                    <div className="flex items-center gap-2">
                      <img src={assignee?.avatar} alt="" className="w-6 h-6 rounded-full" />
                      <span className="text-sm font-semibold text-slate-700">{assignee?.name}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Due Date</p>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar className="w-4 h-4 text-indigo-500" />
                      <span className="text-sm font-semibold">{formatDate(task.dueDate)}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Status</p>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-sm font-semibold text-slate-700 capitalize">{task.status.replace('-', ' ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <AlignLeft className="w-4 h-4" />
                  <h3>Description</h3>
                </div>
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl text-sm">
                  {task.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <Paperclip className="w-4 h-4" />
                    <h3>Attachments</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-3 border border-slate-200 rounded-xl flex items-center justify-between hover:bg-slate-50 cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600 font-bold text-[10px]">PDF</div>
                        <div className="text-xs">
                          <p className="font-bold text-slate-700">Design_Spec.pdf</p>
                          <p className="text-slate-400">1.2 MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <MessageSquare className="w-4 h-4" />
                    <h3>Comments</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
                      <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none">
                        <p className="text-xs text-slate-600 leading-relaxed">Let's make sure the color palette matches the branding guidelines.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex-shrink-0 flex items-center justify-center font-bold text-indigo-600 text-[10px]">ME</div>
                    <input type="text" placeholder="Add a comment..." className="flex-1 bg-slate-50 border-none rounded-full px-4 py-2 text-xs focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={onClose} className="px-6 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-colors text-sm">Close</button>
              <button className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4" />
                Mark as Complete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}