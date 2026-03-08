import { Project, Task, User, Notification } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alex Rivera', email: 'alex@company.com', role: 'admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@company.com', role: 'manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: '3', name: 'James Wilson', email: 'james@company.com', role: 'member', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
  { id: '4', name: 'Elena Gomez', email: 'elena@company.com', role: 'member', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Apollo SaaS Platform',
    description: 'Next-gen analytics platform for enterprise customers focusing on real-time data visualization.',
    ownerId: '1',
    teamIds: ['1', '2', '3'],
    startDate: '2024-01-10',
    endDate: '2024-06-30',
    status: 'active',
    progress: 65,
  },
  {
    id: 'p2',
    name: 'Customer Portal Redesign',
    description: 'Modernizing the legacy customer portal with React 19 and Tailwind CSS for better UX.',
    ownerId: '2',
    teamIds: ['2', '4'],
    startDate: '2024-02-15',
    endDate: '2024-05-20',
    status: 'active',
    progress: 30,
  },
  {
    id: 'p3',
    name: 'Internal API V2',
    description: 'Refactoring existing internal APIs to GraphQL and improving performance by 40%.',
    ownerId: '1',
    teamIds: ['1', '3', '4'],
    startDate: '2024-03-01',
    endDate: '2024-04-15',
    status: 'on-hold',
    progress: 10,
  },
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Implement Auth logic',
    description: 'Set up JWT authentication with refresh token flow.',
    status: 'todo',
    priority: 'high',
    assigneeId: '3',
    dueDate: '2024-03-25',
    createdAt: '2024-03-10',
    commentsCount: 3,
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Dashboard UI Mockups',
    description: 'Create high-fidelity mockups for the main dashboard views.',
    status: 'in-progress',
    priority: 'medium',
    assigneeId: '2',
    dueDate: '2024-03-20',
    createdAt: '2024-03-12',
    commentsCount: 5,
  },
  {
    id: 't3',
    projectId: 'p1',
    title: 'Database Schema Design',
    description: 'Define relational schema for tasks and projects.',
    status: 'done',
    priority: 'high',
    assigneeId: '1',
    dueDate: '2024-03-15',
    createdAt: '2024-03-05',
    commentsCount: 8,
  },
  {
    id: 't4',
    projectId: 'p2',
    title: 'Color Palette Selection',
    description: 'Finalize the primary and secondary color palettes for the portal.',
    status: 'review',
    priority: 'low',
    assigneeId: '4',
    dueDate: '2024-03-22',
    createdAt: '2024-03-18',
    commentsCount: 2,
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'New Task Assigned',
    message: 'Alex assigned you "Implement Auth logic"',
    type: 'assignment',
    timestamp: '2024-03-20T10:30:00Z',
    isRead: false,
  },
  {
    id: 'n2',
    title: 'New Comment',
    message: 'Sarah commented on "Dashboard UI Mockups"',
    type: 'comment',
    timestamp: '2024-03-19T15:45:00Z',
    isRead: true,
  },
];