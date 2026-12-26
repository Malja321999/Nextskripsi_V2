"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import SidebarC from "../component/SidebarC";
import GHome from "../asset/home.png";
import { FaArrowRight, FaBookOpen, FaClipboardCheck, FaGraduationCap, FaChartLine, FaPlay } from "react-icons/fa";
import { GiTeacher } from "react-icons/gi";

const Home = () => {
  const { data: session }: { data: any; status: string } = useSession();
  const name = session?.user?.fullname || session?.user?.name || "Siswa";
  const isTeacher = session?.user?.role === "admin";

  const stats = [
    { label: "Materi", value: "3 Bab", detail: "Materi pembelajaran", icon: FaBookOpen, tone: "bg-blue-50 text-blue-700" },
    { label: "Kuis", value: "3 Kuis", detail: "Latihan tiap bab", icon: FaClipboardCheck, tone: "bg-emerald-50 text-emerald-700" },
    { label: "Ujian Akhir", value: "1 Ujian", detail: "Evaluasi pembelajaran", icon: FaGraduationCap, tone: "bg-orange-50 text-orange-700" },
    { label: "Kelas", value: "VII SMP", detail: "Program pembelajaran", icon: FaChartLine, tone: "bg-violet-50 text-violet-700" },
  ];

  const lessons = [
    { title: "Bilangan Positif dan Negatif", subtitle: "Kenali bilangan bulat pada garis bilangan.", href: "/bab1_1", tone: "from-blue-500 to-blue-700", art: "−3   −2   −1   0   1   2   3" },
    { title: "Penjumlahan dan Pengurangan", subtitle: "Pelajari operasi hitung bilangan bulat.", href: "/bab2", tone: "from-cyan-500 to-teal-600", art: "+  −  +  −" },
    { title: "Perkalian dan Pembagian", subtitle: "Pahami aturan tanda dalam operasi.", href: "/bab3", tone: "from-indigo-500 to-violet-600", art: "×  ÷  ×  ÷" },
  ];

  return (
    <div className="min-h-screen bg-[#edf4ff] text-slate-800 lg:flex">
      <SidebarC />
      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          <header className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-blue-600">Beranda / Dashboard</p>
              <h1 className="mt-1 text-xl font-extrabold tracking-tight text-[#102f70] sm:text-2xl">Dashboard {isTeacher ? "Guru" : "Siswa"}</h1>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-3 py-2 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700">{isTeacher ? <GiTeacher /> : <FaGraduationCap />}</span>
              <span className="hidden sm:block"><span className="block text-xs font-bold text-blue-950">{name}</span><span className="block text-[10px] text-slate-500">{isTeacher ? "Guru" : "Siswa"}</span></span>
            </div>
          </header>

          <section className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-r from-[#082f80] via-[#0757c6] to-[#2b83ed] px-5 py-7 text-white shadow-lg shadow-blue-900/10 sm:px-8 sm:py-9 lg:px-10">
            <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border-[30px] border-white/10" />
            <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-cyan-300/15 blur-2xl" />
            <div className="relative z-10 grid items-center gap-5 md:grid-cols-[1fr_220px]">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-blue-100">Platform pembelajaran matematika</span>
                <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">Selamat datang, {name}!</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">Terus belajar dan raih prestasimu di Nextskripsi v2. Yuk, lanjutkan perjalanan memahami bilangan bulat.</p>
                <Link href="/bab1_1" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-blue-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50"><FaPlay /> Mulai Belajar <FaArrowRight /></Link>
              </div>
              <div className="relative mx-auto hidden w-full max-w-[210px] md:block">
                <Image src={GHome} alt="Ilustrasi belajar matematika" priority className="h-auto w-full drop-shadow-2xl" />
              </div>
            </div>
          </section>

          <section className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map(({label,value,detail,icon:Icon,tone}) => (
              <article key={label} className="flex min-w-0 items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${tone}`}><Icon /></span>
                <span className="min-w-0"><span className="block text-[11px] font-semibold text-slate-500">{label}</span><strong className="block truncate text-lg font-black text-[#102f70] sm:text-xl">{value}</strong><span className="block truncate text-[10px] text-slate-400">{detail}</span></span>
              </article>
            ))}
          </section>

          <section className="mt-7">
            <div className="mb-4 flex items-end justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-blue-600">Mulai dari sini</p><h2 className="mt-1 text-lg font-extrabold text-[#102f70] sm:text-xl">Materi populer</h2></div><Link href="/bab1_1" className="text-xs font-bold text-blue-700 hover:text-blue-900">Lihat materi <FaArrowRight className="ml-1 inline" /></Link></div>
            <div className="grid gap-4 md:grid-cols-3">
              {lessons.map((lesson) => (
                <Link key={lesson.href} href={lesson.href} className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className={`flex h-28 items-center justify-center bg-gradient-to-br ${lesson.tone} text-2xl font-black tracking-widest text-white sm:h-32`}>{lesson.art}</div>
                  <div className="p-4"><h3 className="font-extrabold text-[#102f70]">{lesson.title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{lesson.subtitle}</p><span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-700">Buka materi <FaArrowRight className="transition group-hover:translate-x-1" /></span></div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-7 grid gap-4 md:grid-cols-2">
            <Link href="/bab1_kuis" className="flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"><span className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600"><FaClipboardCheck /></span><span><strong className="block text-sm text-[#102f70]">Latihan Kuis</strong><span className="mt-1 block text-xs text-slate-500">Uji pemahamanmu setelah belajar.</span></span></span><FaArrowRight className="text-blue-600" /></Link>
            <Link href="/ujian_akhir" className="flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"><span className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600"><FaGraduationCap /></span><span><strong className="block text-sm text-[#102f70]">Ujian Akhir</strong><span className="mt-1 block text-xs text-slate-500">Persiapkan diri untuk evaluasi akhir.</span></span></span><FaArrowRight className="text-blue-600" /></Link>
          </section>

          {isTeacher && <section className="mt-7"><Link href="/halaman_guru/data_siswa" className="flex items-center justify-between rounded-2xl bg-[#0c347e] p-5 text-white shadow-sm transition hover:bg-blue-800"><span className="flex items-center gap-3"><GiTeacher className="text-2xl" /><span><strong className="block text-sm">Ruang Guru</strong><span className="mt-1 block text-xs text-blue-100">Kelola siswa dan aktivitas pembelajaran.</span></span></span><FaArrowRight /></Link></section>}
        </div>
      </main>
    </div>
  );
};

export default Home;
