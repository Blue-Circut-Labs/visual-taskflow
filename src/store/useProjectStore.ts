import { useState, useCallback } from 'react';
import { Project, Task, User, Notification, Status } from '../types';
import { MOCK_PROJECTS, MOCK_TASKS, MOCK_USERS, MOCK_NOTIFICATIONS } from './mockData';

export function useProjectStore() {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [users] = useState<User[]>(MOCK_USERS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const moveTask = useCallback((taskId: string, newStatus: Status) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  }, []);

  const addProject = useCallback((project: Project) => {
    setProjects(prev => [...prev, project]);
  }, []);

  const addTask = useCallback((task: Task) => {
    setTasks(prev => [...prev, task]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  return {
    projects,
    tasks,
    users,
    notifications,
    moveTask,
    addProject,
    addTask,
    markNotificationRead,
  };
}