"use client";
import SidebarC from "../component/SidebarC";

const DashboardCPL = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="cpl-layout lg:flex">
      <SidebarC />
      <main className="cpl-page min-w-0 flex-1 px-3 py-5 sm:px-5 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
};

export default DashboardCPL;
