"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Bilcon from "../asset/Bilcon.svg";
import { FaBookOpen, FaClipboardCheck, FaHome, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { TbCircleNumber1, TbCircleNumber2, TbCircleNumber3 } from "react-icons/tb";
import { BsChevronDown } from "react-icons/bs";

const chapters = [
  { title: "Bilangan Positif dan Negatif", icon: TbCircleNumber1, items: [{ title: "Materi", href: "/bab1_1" }, { title: "Kuis 1", href: "/bab1_kuis" }], active: ["/bab1_1", "/bab1_2", "/bab1_kuis"] },
  { title: "Penjumlahan dan Pengurangan", icon: TbCircleNumber2, items: [{ title: "Materi", href: "/bab2" }, { title: "Kuis 2", href: "/bab2_kuis" }], active: ["/bab2", "/bab2_kuis"] },
  { title: "Perkalian dan Pembagian", icon: TbCircleNumber3, items: [{ title: "Materi", href: "/bab3" }, { title: "Kuis 3", href: "/bab3_kuis" }], active: ["/bab3", "/bab3_kuis"] },
];

export default function SidebarC() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(() => {
    const index = chapters.findIndex((chapter) => chapter.active.includes(pathname));
    return index < 0 ? null : index;
  });

  const closeMobile = () => setMobileOpen(false);
  const linkClass = (active: boolean) =>
    `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${active ? "bg-blue-600 text-white shadow-md shadow-blue-950/20" : "text-blue-100/85 hover:bg-white/10 hover:text-white"}`;

  const navigation = (
    <>
      <Link href="/HomePage" onClick={closeMobile} className={linkClass(pathname === "/HomePage")}>
        <FaHome className="h-4 w-4 shrink-0" />
        {!collapsed && <span>Beranda</span>}
      </Link>

      <div className="pt-4">
        {!collapsed && <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-blue-200/60">Pembelajaran</p>}
        <div className="space-y-1.5">
          {chapters.map((chapter, index) => {
            const Icon = chapter.icon;
            const active = chapter.active.includes(pathname);
            const open = expanded === index;
            return (
              <div key={chapter.title}>
                <button type="button" title={collapsed ? chapter.title : undefined}
                  onClick={() => collapsed ? setCollapsed(false) : setExpanded(open ? null : index)}
                  className={linkClass(active)}>
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <><span className="min-w-0 flex-1 text-left text-xs leading-5">{chapter.title}</span><BsChevronDown className={`shrink-0 text-xs transition-transform ${open ? "rotate-180" : ""}`} /></>}
                </button>
                {!collapsed && open && (
                  <div className="ml-5 mt-1 space-y-1 border-l border-blue-300/30 pl-4">
                    {chapter.items.map((item) => {
                      const selected = pathname === item.href || (item.href === "/bab1_1" && pathname === "/bab1_2");
                      const ItemIcon = item.title.startsWith("Kuis") ? FaClipboardCheck : FaBookOpen;
                      return <Link key={item.href} href={item.href} onClick={closeMobile}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition ${selected ? "bg-white text-blue-900" : "text-blue-100/75 hover:bg-white/10 hover:text-white"}`}>
                        <ItemIcon className="text-sm" />{item.title}
                      </Link>;
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5 pt-4">
        {!collapsed && <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-blue-200/60">Akun</p>}
        <Link href="/capem" onClick={closeMobile} className={linkClass(pathname === "/capem")}>
          <FaBookOpen className="h-4 w-4 shrink-0" />{!collapsed && <span>Kurikulum</span>}
        </Link>
      <Link href="/ujian_akhir" onClick={closeMobile} className={linkClass(pathname === "/ujian_akhir")}>
          <FaClipboardCheck className="h-4 w-4 shrink-0" />{!collapsed && <span>Ujian</span>}
        </Link>
        <Link href="/profile" onClick={closeMobile} className={linkClass(pathname === "/profile")}>
          <FaUserCircle className="h-4 w-4 shrink-0" />{!collapsed && <span>Profil</span>}
        </Link>
      </div>
    </>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-blue-100 bg-white px-4 lg:hidden">
        <Link href="/HomePage" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-950"><Image src={Bilcon} width={25} height={25} alt="Nextskripsi v2" /></span>
          <span className="text-sm font-extrabold text-blue-950">Nextskripsi v2</span>
        </Link>
        <button type="button" aria-label={mobileOpen ? "Tutup menu" : "Buka menu"} onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {mobileOpen && <button aria-label="Tutup menu" onClick={closeMobile} className="fixed inset-0 z-40 bg-slate-950/45 lg:hidden" />}

      <aside className={`fixed inset-y-0 left-0 z-50 flex h-screen shrink-0 flex-col bg-gradient-to-b from-[#082d78] via-[#0b439e] to-[#082d78] text-white shadow-xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-20 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "lg:w-[82px]" : "lg:w-[260px]"} w-[min(82vw,280px)]`}>
        <div className={`flex h-20 shrink-0 items-center border-b border-white/10 ${collapsed ? "justify-center px-2" : "gap-3 px-5"}`}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
            <Image src={Bilcon} width={31} height={31} alt="Logo Nextskripsi" />
          </span>
          {!collapsed && <div className="min-w-0"><p className="font-extrabold tracking-tight">Nextskripsi v2</p><p className="text-[10px] font-medium text-blue-100/70">Belajar matematika lebih mudah</p></div>}
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-5">
          {navigation}
          {!collapsed && <div className="mt-8 rounded-xl border border-white/10 bg-white/10 p-3"><p className="text-xs font-bold">Bilangan Bulat</p><p className="mt-1 text-[10px] leading-4 text-blue-100/75">Kelas VII SMP</p></div>}
        </div>
        <div className="hidden border-t border-white/10 p-3 lg:block">
          <button type="button" onClick={() => setCollapsed(!collapsed)} className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold text-blue-100 transition hover:bg-white/10">
            <span className="text-base">{collapsed ? "»" : "«"}</span>{!collapsed && "Perkecil menu"}
          </button>
        </div>
      </aside>
    </>
  );
}
