"use client";
import SidebarC from "../component/SidebarC";
import NavBar from "../component/Navbar";

const DashboardContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-dvh flex justify-start items-start overflow-y-hidden overflow-x-hidden">
      <SidebarC />
      <div className="min-w-0 flex-1 overflow-y-auto p-2 md:p-4 text-white">{children}</div>
    </div>
  );
};

export default DashboardContent;
