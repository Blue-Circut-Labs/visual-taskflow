import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useProjectStore } from '../store/useProjectStore';

export function DashboardLayout() {
  const { users } = useProjectStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const currentUser = users[0];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        <Navbar user={currentUser} onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 lg:p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}