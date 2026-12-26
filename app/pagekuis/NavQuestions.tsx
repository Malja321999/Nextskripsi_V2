"use client";

import React, { useState, useEffect } from "react";

const Timer = ({ calculatePoints, Timer }: any) => {
  // Setel waktu awal dalam detik (diambil dari TimerKuis || TimirUjianAkhir)
  const [timeLeft, setTimeLeft] = useState(Timer);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    // Jika timer tidak aktif atau waktu habis, jangan lakukan apa-apa
    if (!isActive || timeLeft === 0) return;

    // Mengurangi waktu setiap detik
    const intervalId = setInterval(() => {
      setTimeLeft((time: any) => time - 1);
    }, 1000);

    // Bersihkan interval saat komponen di-unmount
    return () => clearInterval(intervalId);
  }, [calculatePoints, isActive, timeLeft]);

  // Fungsi untuk menghentikan timer
  const stopTimer = () => {
    setIsActive(false);
  };

  // Format waktu menjadi menit:detik
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Periksa jika waktu habis dan hentikan timer
  useEffect(() => {
    if (timeLeft === 0) {
      stopTimer();
      alert("Waktu habis");
      calculatePoints();
    }
  }, [calculatePoints, timeLeft]);

  return (
    <div>
      <h1>{formatTime()}</h1>
    </div>
  );
};

export default function NavQuestions({
  questions,
  userAnswers,
  currentQuestion,
  setCurrentQuestion,
  allQuestionsAnswered,
  calculatePoints,
  TimerKuis,
  TimerUjianAkhir,
}: any) {
  const Cek =
    !allQuestionsAnswered() && currentQuestion == questions.length - 1;
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full flex-col items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
        <div className="w-full rounded-lg bg-blue-50 px-3 py-2 text-center text-xs font-extrabold text-blue-900">
          Waktu Pengerjaan
        </div>
        <div className="w-fit rounded-lg border border-blue-100 bg-white px-4 py-2 text-center text-lg font-black tabular-nums text-blue-800">
          <Timer
            calculatePoints={calculatePoints}
            Timer={TimerKuis || TimerUjianAkhir}
          />
        </div>
      </div>
      <div className="w-full rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
        <h1 className="mb-4 w-full rounded-lg bg-blue-50 px-3 py-2 text-center text-xs font-extrabold text-blue-900">
          Nomor Soal
        </h1>
        <ul
          className={`grid grid-cols-5 text-center text-sm font-bold gap-2 rounded-md p-2 w-full ${
            Cek && "border-4 border-rose-500"
          }`}
        >
          {questions.map((question: any, index: number) => (
            <li
              onClick={() => setCurrentQuestion(index)}
              key={index}
              className={`flex aspect-square items-center justify-center rounded-lg border text-center text-sm font-bold text-blue-900 cursor-pointer 
            ${currentQuestion === index ? "border-sky-700" : "border-white"}
            ${userAnswers[index] !== "" ? "bg-sky-300" : "bg-white"} `}
            >
              {index + 1}
            </li>
          ))}
        </ul>
        <div className="mt-3 w-full text-left text-xs font-semibold text-slate-600">
          <h1 className="mb-2 text-sm font-extrabold text-blue-900">Keterangan</h1>
          <div className="flex flex-col gap-2">
            <div className="flex w-full items-center gap-2">
              <div className="w-16 rounded-md border border-blue-100 bg-white px-2 py-1 text-center text-xs text-blue-900">
                Putih
              </div>
              = Belum dijawab
            </div>
            <div className="flex w-full items-center gap-2">
              <div className="w-16 rounded-md border border-blue-200 bg-blue-100 px-2 py-1 text-center text-xs text-blue-900">
                Biru
              </div>
              = Sudah dijawab
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center items-center">
        {allQuestionsAnswered() ? (
          <button
            type="button"
            onClick={() => calculatePoints()}
            className="w-full rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-800"
          >
            Submit Quiz
          </button>
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
}
