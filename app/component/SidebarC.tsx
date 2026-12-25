"use client";

import Image from "next/image";
import Bilcon from "../asset/Bilcon.svg";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbCircleNumber1, TbCircleNumber2, TbCircleNumber3 } from "react-icons/tb";
import { FaBookOpen, FaClipboardCheck } from "react-icons/fa";
import { BsChevronDown } from "react-icons/bs";

const chapters = [
  {
    title: "Bilangan Positif dan Negatif",
    icon: TbCircleNumber1,
    items: [{ title: "Materi", href: "/bab1_1" }, { title: "Kuis 1", href: "/bab1_kuis" }],
    active: ["/bab1_1", "/bab1_2", "/bab1_kuis"],
  },
  {
    title: "Penjumlahan dan Pengurangan",
    icon: TbCircleNumber2,
    items: [{ title: "Materi", href: "/bab2" }, { title: "Kuis 2", href: "/bab2_kuis" }],
    active: ["/bab2", "/bab2_kuis"],
  },
  {
    title: "Perkalian dan Pembagian",
    icon: TbCircleNumber3,
    items: [{ title: "Materi", href: "/bab3" }, { title: "Kuis 3", href: "/bab3_kuis" }],
    active: ["/bab3", "/bab3_kuis"],
  },
];

const SidebarC = () => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(() => {
    const index = chapters.findIndex((chapter) => chapter.active.includes(pathname));
    return index < 0 ? 0 : index;
  });

  return (
    <aside className={`sticky top-0 z-20 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-300 ${collapsed ? "w-[76px]" : "w-[280px]"}`}>
      <div className={`flex h-20 items-center border-b border-slate-100 ${collapsed ? "justify-center px-2" : "gap-3 px-5"}`}>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#123b59]">
          <Image src={Bilcon} width={27} height={27} alt="Logo BILBUL" />
        </span>
        {!collapsed && <div className="min-w-0"><p className="font-extrabold tracking-wide text-[#123b59]">BILBUL</p><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">Ruang belajar</p></div>}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-6">
        {!collapsed && <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Menu pembelajaran</p>}
        <nav className="space-y-2">
          {chapters.map((chapter, index) => {
            const Icon = chapter.icon;
            const isActive = chapter.active.includes(pathname);
            const isOpen = expanded === index;
            return (
              <div key={chapter.title}>
                <button type="button" title={collapsed ? chapter.title : undefined} onClick={() => collapsed ? setCollapsed(false) : setExpanded(isOpen ? null : index)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${isActive ? "bg-[#e8f4f6] text-[#126b7b]" : "text-slate-600 hover:bg-slate-50 hover:text-[#123b59]"} `}>
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <><span className="min-w-0 flex-1 text-xs font-bold leading-5">{chapter.title}</span><BsChevronDown className={`shrink-0 text-xs transition-transform ${isOpen ? "rotate-180" : ""}`} /></>}
                </button>
                {!collapsed && isOpen && <div className="ml-5 mt-1 space-y-1 border-l border-slate-200 pl-4">
                  {chapter.items.map((item) => {
                    const selected = pathname === item.href || (item.href === "/bab1_1" && pathname === "/bab1_2");
                    const ItemIcon = item.title.startsWith("Kuis") ? FaClipboardCheck : FaBookOpen;
                    return <Link key={item.href} href={item.href} className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition ${selected ? "bg-[#123b59] text-white shadow-sm" : "text-slate-500 hover:bg-slate-100 hover:text-[#123b59]"}`}><ItemIcon className="text-sm" />{item.title}</Link>;
                  })}
                </div>}
              </div>
            );
          })}
          <Link href="/ujian_akhir" className={`flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold transition ${pathname === "/ujian_akhir" ? "bg-[#123b59] text-white" : "text-slate-600 hover:bg-slate-50 hover:text-[#123b59]"}`} title={collapsed ? "Ujian Akhir" : undefined}>
            <FaClipboardCheck className="h-5 w-5 shrink-0" />{!collapsed && "Ujian Akhir"}
          </Link>
        </nav>
      </div>

      <div className="border-t border-slate-100 p-3">
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-[#123b59]">
          <span className="text-base">{collapsed ? "»" : "«"}</span>{!collapsed && "Perkecil menu"}
        </button>
      </div>
    </aside>
  );
};

export default SidebarC;
