import SidebarC from "../component/SidebarC";

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="quiz-layout lg:flex">
      <SidebarC />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
