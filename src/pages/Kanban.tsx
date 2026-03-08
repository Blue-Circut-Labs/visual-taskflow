import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { MoreHorizontal, Plus, Calendar, MessageSquare, Paperclip, ChevronRight, GripVertical, Search, Filter } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import { Task, Status } from '../types';
import { cn } from '../lib/utils';
import { TaskDialog } from '../components/TaskDialog';

const COLUMNS: { id: Status; label: string; color: string }[] = [
  { id: 'todo', label: 'Todo', color: 'bg-slate-500' },
  { id: 'in-progress', label: 'In Progress', color: 'bg-amber-500' },
  { id: 'review', label: 'Review', color: 'bg-indigo-500' },
  { id: 'done', label: 'Done', color: 'bg-emerald-500' },
];

export function Kanban() {
  const { tasks, moveTask, users } = useProjectStore();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const onDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === result.source.droppableId && destination.index === result.source.index) return;

    moveTask(draggableId, destination.droppableId as Status);
  };

  const getAssignee = (id: string) => users.find(u => u.id === id);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsDialogOpen(true);
  };

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Project Board</h1>
          <p className="text-slate-500">Manage tasks across different stages of completion.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {users.map(user => (
              <img
                key={user.id}
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full border-2 border-white ring-1 ring-slate-100"
                title={user.name}
              />
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4 text-indigo-600" />
            <span>Add View</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:max-w-xs group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search tasks..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <select className="flex-1 sm:flex-none px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 font-medium focus:outline-none">
            <option>All Projects</option>
            <option>Apollo SaaS Platform</option>
            <option>Customer Portal Redesign</option>
          </select>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex flex-col lg:flex-row gap-6 h-full overflow-x-auto pb-4 scrollbar-hide">
          {COLUMNS.map(column => (
            <div key={column.id} className="flex-1 min-w-[320px] max-w-[400px] flex flex-col gap-4">
              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm border-t-4 border-t-indigo-500">
                <div className="flex items-center gap-3">
                  <div className={cn("w-2 h-2 rounded-full", column.color)} />
                  <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">{column.label}</h3>
                  <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-xs font-bold">
                    {tasks.filter(t => t.status === column.id).length}
                  </span>
                </div>
                <button className="p-1.5 text-slate-400 hover:bg-slate-50 rounded-lg">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={cn(
                      "flex-1 flex flex-col gap-4 min-h-[500px] p-1 transition-colors duration-200 rounded-xl",
                      snapshot.isDraggingOver ? "bg-indigo-50/50" : ""
                    )}
                  >
                    {tasks
                      .filter(t => t.status === column.id)
                      .map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              onClick={() => handleTaskClick(task)}
                              className={cn(
                                "bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative cursor-pointer",
                                snapshot.isDragging ? "shadow-2xl ring-2 ring-indigo-500 rotate-2" : ""
                              )}
                            >
                              <div className="flex items-start justify-between mb-4">
                                <span className={cn(
                                  "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                  task.priority === 'high' ? "bg-rose-50 text-rose-600 border border-rose-100" :
                                  task.priority === 'medium' ? "bg-amber-50 text-amber-600 border border-amber-100" :
                                  "bg-blue-50 text-blue-600 border border-blue-100"
                                )}>
                                  {task.priority}
                                </span>
                                <button className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-600 transition-opacity">
                                  <MoreHorizontal className="w-4 h-4" />
                                </button>
                              </div>

                              <h4 className="text-sm font-bold text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                                {task.title}
                              </h4>
                              <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                                {task.description}
                              </p>

                              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                <div className="flex items-center gap-3">
                                  {task.commentsCount > 0 && (
                                    <div className="flex items-center gap-1 text-slate-400 text-[10px] font-semibold">
                                      <MessageSquare className="w-3.5 h-3.5" />
                                      <span>{task.commentsCount}</span>
                                    </div>
                                  )}
                                  <div className="flex items-center gap-1 text-slate-400 text-[10px] font-semibold">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                  </div>
                                </div>
                                <img
                                  src={getAssignee(task.assigneeId)?.avatar}
                                  alt="Assignee"
                                  className="w-6 h-6 rounded-full border border-slate-100 ring-2 ring-white"
                                />
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      <TaskDialog
        isOpen={isDialogOpen}
        task={selectedTask}
        assignee={selectedTask ? getAssignee(selectedTask.assigneeId) : undefined}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
}