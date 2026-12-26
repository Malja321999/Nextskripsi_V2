"use client";

import SidebarC from "../component/SidebarC";

const DashboardContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen w-full items-start overflow-x-hidden bg-slate-50 text-slate-900">
      <SidebarC />
      <main className="min-w-0 flex-1 p-3 sm:p-5 lg:p-7">
        <div className="dashboard-page mx-auto w-full max-w-[1600px]">{children}</div>
      </main>
    </div>
  );
};

export default DashboardContent;
