"use client";
import Sidebar from "../component/Sidebar";

const DashboardCPL = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen flex flex-row justify-start overflow-y-hidden">
      <Sidebar />
      {/* {children adalah pengabungan dari Halaman : Capaian Pembelajaran, Tujuan Pembelajaran, dan Peta Konsep Pembelajaraan */}
      <div className="cpl-page min-w-0 flex-1 p-3 sm:p-5 lg:p-7">{children}</div>
    </div>
  );
};

export default DashboardCPL;
