export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'review' | 'done';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'member';
  avatar: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assigneeId: string;
  dueDate: string;
  createdAt: string;
  attachments?: string[];
  commentsCount: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  teamIds: string[];
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'assignment' | 'comment' | 'deadline' | 'update';
  timestamp: string;
  isRead: boolean;
}