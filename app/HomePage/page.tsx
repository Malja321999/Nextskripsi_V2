"use client";

import Footer from "../component/Footer";
import GHome from "../asset/home.png";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { FaFlag, FaCheckCircle, FaArrowRight, FaBookOpen, FaUserCircle, FaInfoCircle } from "react-icons/fa";
import { GiTeacher } from "react-icons/gi";
import { useAppContext } from "../context/AppWrapper";

const Home = () => {
  const { data: session }: { data: any; status: string } = useSession();
  const { setModalIsOpen } = useAppContext();

  const shortcuts = [
    ...(session?.user?.role === "admin"
      ? [{ href: "/halaman_guru/data_siswa", title: "Ruang Guru", description: "Kelola siswa dan pembelajaran", icon: GiTeacher, tone: "bg-amber-50 text-amber-700" }]
      : []),
    { href: "/capem", title: "Kurikulum", description: "Lihat capaian pembelajaran", icon: FaFlag, tone: "bg-sky-50 text-sky-700" },
    { href: "/bab1_1", title: "Materi Belajar", description: "Jelajahi materi bilangan bulat", icon: FaBookOpen, tone: "bg-emerald-50 text-emerald-700" },
    { href: "/profile", title: "Profil Saya", description: "Lihat informasi akun", icon: FaUserCircle, tone: "bg-violet-50 text-violet-700" },
    { href: "/about", title: "Tentang Aplikasi", description: "Kenali platform BILBUL", icon: FaInfoCircle, tone: "bg-orange-50 text-orange-700" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f8fb] pb-20 text-slate-800">
      <div className="pointer-events-none absolute -right-28 -top-32 h-[28rem] w-[28rem] rounded-full bg-cyan-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-[34rem] h-80 w-80 rounded-full bg-amber-100/60 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-5 pb-12 pt-10 sm:px-8 lg:px-10 lg:pt-14">
        <header className="mb-12 flex items-center justify-between">
          <Link href="/HomePage" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#123b59] text-sm font-black tracking-tight text-white shadow-lg shadow-slate-900/10">BB</span>
            <span>
              <span className="block text-lg font-extrabold tracking-tight text-[#123b59]">BILBUL</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[.22em] text-slate-400">Belajar jadi lebih mudah</span>
            </span>
          </Link>
          <span className="hidden rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-500 shadow-sm sm:inline-flex">
            MEDIA PEMBELAJARAN • KELAS VII SMP
          </span>
        </header>

        <section className="grid items-center gap-10 rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_24px_80px_-45px_rgba(15,55,80,.35)] backdrop-blur sm:p-9 lg:grid-cols-[1.05fr_.95fr] lg:gap-6 lg:p-12">
          <div className="max-w-2xl py-2">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-teal-800">
              <span className="h-2 w-2 rounded-full bg-teal-500" /> Platform belajar interaktif
            </span>
            <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-[#123b59] sm:text-5xl lg:text-[3.65rem]">
              Kenali dunia
              <span className="block text-[#1595a5]">Bilangan Bulat.</span>
              <span className="block">Belajar tanpa batas.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Media pembelajaran online untuk siswa kelas VII SMP. Pelajari konsep bilangan bulat melalui materi, aktivitas, dan latihan yang dirancang agar belajar terasa lebih menyenangkan.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-slate-600">
              {["Belajar daring", "Kapan pun", "Di mana pun"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><FaCheckCircle className="text-teal-600" />{item}</span>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/bab1_1" onClick={() => setModalIsOpen(true)} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#123b59] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#123b59]/20 transition hover:-translate-y-0.5 hover:bg-[#1a587a]">
                Mulai belajar <FaArrowRight />
              </Link>
              <Link href="/capem" className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-[#123b59] transition hover:border-teal-300 hover:bg-teal-50">
                Lihat kurikulum
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center">
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-100 to-amber-100 blur-2xl" />
            <div className="relative w-full rounded-[1.75rem] bg-gradient-to-br from-[#e5f6f6] via-[#f2f8fb] to-[#fff3df] p-5 sm:p-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[.18em] text-[#176b87]">Belajar interaktif</span>
                <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold text-teal-700">KELAS VII</span>
              </div>
              <Image src={GHome} alt="Ilustrasi pembelajaran bilangan bulat" priority className="relative mx-auto h-auto w-full max-w-[340px] drop-shadow-xl" />
              <div className="mt-2 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm backdrop-blur">
                <p className="text-xs font-semibold text-slate-400">Topik pembelajaran</p>
                <p className="mt-1 text-lg font-extrabold text-[#123b59]">Bilangan Positif & Negatif</p>
                <p className="mt-1 text-sm text-slate-500">Pahami konsep, lalu uji kemampuanmu.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-700">Jelajahi aplikasi</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#123b59] sm:text-3xl">Apa yang ingin kamu pelajari?</h2>
            </div>
            <p className="text-sm text-slate-500">Pilih menu untuk melanjutkan.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shortcuts.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group flex min-h-[132px] items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5">
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${item.tone}`}><Icon /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold text-[#123b59]">{item.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-500">{item.description}</span>
                  </span>
                  <FaArrowRight className="shrink-0 text-sm text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-600" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <div className="relative mt-2"><Footer /></div>
    </main>
  );
};

export default Home;
