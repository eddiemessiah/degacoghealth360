
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-5%] left-[-10%] w-[30rem] h-[30rem] bg-indigo-600/5 rounded-full blur-[100px]"></div>
      </div>

      <Sidebar />
      
      <main className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <TopNav />
        <div className="p-6 md:p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
