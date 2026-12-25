"use client";
import Sidebar from "../component/Sidebar";

const DashboardCPL = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-dvh flex flex-row justify-start overflow-y-hidden">
      <Sidebar />
      {/* {children adalah pengabungan dari Halaman : Capaian Pembelajaran, Tujuan Pembelajaran, dan Peta Konsep Pembelajaraan */}
      <div className="min-w-0 flex-1 overflow-auto p-2 md:p-4">{children}</div>
    </div>
  );
};

export default DashboardCPL;
