"use client";
import React, { useState } from "react";

const Page = () => {
  const [numbers, setNumbers] = useState<number[]>([
    11, 12, -60, -72, -13, -15, -1, 21, -5, 6, 4, -9,
  ]);
  const [selectedNumbers1, setSelectedNumbers1] = useState<number[]>([]);
  const [selectedNumbers2, setSelectedNumbers2] = useState<number[]>([]);
  const [selectedNumbers3, setSelectedNumbers3] = useState<number[]>([]);
  const [selectedNumbers4, setSelectedNumbers4] = useState<number[]>([]);
  const [selectedNumbers5, setSelectedNumbers5] = useState<number[]>([]);

  const checkAnswer = () => {
    // Correct answers array
    const correctAnswers1 = [-72];
    const correctAnswers2 = [-60];
    const correctAnswers3 = [21];
    const correctAnswers4 = [-9];
    const correctAnswers5 = [-5];

    // Check if selectedNumbers match correctAnswers
    const isCorrect1 =
      selectedNumbers1.length === correctAnswers1.length &&
      selectedNumbers1.every((val) => correctAnswers1.includes(val));
    const isCorrect2 =
      selectedNumbers2.length === correctAnswers2.length &&
      selectedNumbers2.every((val) => correctAnswers2.includes(val));
    const isCorrect3 =
      selectedNumbers3.length === correctAnswers3.length &&
      selectedNumbers3.every((val) => correctAnswers3.includes(val));
    const isCorrect4 =
      selectedNumbers4.length === correctAnswers4.length &&
      selectedNumbers4.every((val) => correctAnswers4.includes(val));
    const isCorrect5 =
      selectedNumbers5.length === correctAnswers5.length &&
      selectedNumbers5.every((val) => correctAnswers5.includes(val));

    if (isCorrect1 && isCorrect2 && isCorrect3 && isCorrect4 && isCorrect5) {
      alert("Jawaban Benar!");
    } else {
      alert("Jawaban Salah, Coba lagi!");
      resetQuiz();
    }
  };

  const resetQuiz = () => {
    setNumbers([11, 12, -60, -72, -13, -15, -1, 21, -5, 6, 4, -9]); // Reset the original numbers
    setSelectedNumbers1([]);
    setSelectedNumbers2([]);
    setSelectedNumbers3([]);
    setSelectedNumbers4([]);
    setSelectedNumbers5([]);

    // Clear the answer area
  };

  const handleDragStart = (e: any, number: number, origin: string) => {
    e.dataTransfer.setData("number", number);
    e.dataTransfer.setData("origin", origin);
  };

  const handleDrop = (e: any, target: string) => {
    const number = +e.dataTransfer.getData("number");
    const origin = e.dataTransfer.getData("origin");

    if (target === "soal1" && origin === "numbers") {
      setSelectedNumbers1((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (target === "soal2" && origin === "numbers") {
      setSelectedNumbers2((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (target === "soal3" && origin === "numbers") {
      setSelectedNumbers3((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (target === "soal4" && origin === "numbers") {
      setSelectedNumbers4((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (target === "soal5" && origin === "numbers") {
      setSelectedNumbers5((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (
      (target === "numbers" && origin === "soal1") ||
      origin === "soal2" ||
      origin === "soal3" ||
      origin === "soal4" ||
      origin === "soal5"
    ) {
      setNumbers((prev) => [...prev, number]);
      setSelectedNumbers1((prev) => prev.filter((num) => num !== number));
      setSelectedNumbers2((prev) => prev.filter((num) => num !== number));
      setSelectedNumbers3((prev) => prev.filter((num) => num !== number));
      setSelectedNumbers4((prev) => prev.filter((num) => num !== number));
      setSelectedNumbers5((prev) => prev.filter((num) => num !== number));
    }
  };

  const handleDragOver = (e: any) => {
    e.preventDefault();
  };
  return (
    <div className="min-h-[calc(100vh-5rem)] w-full flex flex-col items-center justify-start bg-slate-50 px-3 py-8 sm:px-6">
      <div className="w-full max-w-6xl p-4 sm:p-6 bg-white border border-blue-100 shadow-lg rounded-2xl">
        <div className="p-3 sm:p-5 gap-3 sm:gap-5 grid grid-cols-1 md:grid-cols-3 bg-blue-50 rounded-2xl text-lg sm:text-2xl">
          <div className="flex flex-col gap-2 justify-items-center text-center">
            <div className="bg-red-500 p-5 rounded-md text-[30px]">
              8 x (-9)
            </div>
            <div className="bg-green-500 p-5 rounded-md text-[30px]">
              -10 x 6
            </div>
            <div className="bg-sky-500 p-5 rounded-md text-[30px]">
              -7 x (-3)
            </div>
            <div className="bg-amber-500 p-5 rounded-md text-[30px]">
              -27 : 3
            </div>
            <div className="bg-purple-500 p-5 rounded-md text-[30px]">
              30 : (-6)
            </div>
          </div>
          <div className="flex flex-col gap-2 justify-items-center text-center">
            <div className="bg-gray-500 p-5 rounded-md text-[30px]">{"="}</div>
            <div className="bg-gray-500 p-5 rounded-md text-[30px]">{"="}</div>
            <div className="bg-gray-500 p-5 rounded-md text-[30px]">{"="}</div>
            <div className="bg-gray-500 p-5 rounded-md text-[30px]">{"="}</div>
            <div className="bg-gray-500 p-5 rounded-md text-[30px]">{"="}</div>
          </div>

          <div className="flex flex-col gap-2 justify-items-center text-center">
            <div
              onDrop={(e) => handleDrop(e, "soal1")}
              onDragOver={handleDragOver}
              className="p-5 bg-red-400 rounded text-center font-bold h-[4.4rem] w-[5rem] flex justify-center items-center"
            >
              <div className="flex space-x-2">
                {selectedNumbers1.map((number, index) => (
                  <div
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, number, "soal1")}
                    className="p-1 bg-blue-400 rounded cursor-pointer text-3xl"
                  >
                    {number}
                  </div>
                ))}
              </div>
            </div>
            <div
              onDrop={(e) => handleDrop(e, "soal2")}
              onDragOver={handleDragOver}
              className="p-5 bg-green-400 rounded text-center font-bold h-[4.4rem] w-[5rem] flex justify-center items-center"
            >
              <div className="flex space-x-2">
                {selectedNumbers2.map((number, index) => (
                  <div
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, number, "soal2")}
                    className="p-2 bg-blue-400 rounded cursor-pointer text-3xl"
                  >
                    {number}
                  </div>
                ))}
              </div>
            </div>

            <div
              onDrop={(e) => handleDrop(e, "soal3")}
              onDragOver={handleDragOver}
              className="p-5 bg-sky-400 rounded text-center font-bold h-[4.4rem] w-[5rem] flex justify-center items-center"
            >
              <div className="flex space-x-2">
                {selectedNumbers3.map((number, index) => (
                  <div
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, number, "soal3")}
                    className="p-2 bg-blue-400 rounded cursor-pointer text-3xl"
                  >
                    {number}
                  </div>
                ))}
              </div>
            </div>
            <div
              onDrop={(e) => handleDrop(e, "soal4")}
              onDragOver={handleDragOver}
              className="p-5 bg-amber-400 rounded text-center font-bold h-[4.4rem] w-[5rem] flex justify-center items-center"
            >
              <div className="flex space-x-2">
                {selectedNumbers4.map((number, index) => (
                  <div
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, number, "soal4")}
                    className="p-2 bg-blue-400 rounded cursor-pointer text-3xl"
                  >
                    {number}
                  </div>
                ))}
              </div>
            </div>
            <div
              onDrop={(e) => handleDrop(e, "soal5")}
              onDragOver={handleDragOver}
              className="p-5 bg-purple-400 rounded text-center font-bold h-[4.4rem] w-[5rem] flex justify-center items-center"
            >
              <div className="flex space-x-2">
                {selectedNumbers5.map((number, index) => (
                  <div
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, number, "soal5")}
                    className="p-2 bg-blue-400 rounded cursor-pointer text-3xl"
                  >
                    {number}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            onDrop={(e) => handleDrop(e, "numbers")}
            onDragOver={handleDragOver}
            className="grid grid-cols-3 sm:grid-cols-4 gap-3 p-4 justify-items-center text-center bg-blue-50 border border-blue-100 rounded-xl w-full min-h-56"
          >
            {numbers.map((number, index) => (
              <div
                key={index}
                draggable
                onDragStart={(e) => handleDragStart(e, number, "numbers")}
                className="p-2 bg-blue-700 text-white rounded-xl cursor-grab flex justify-center items-center text-center w-full min-h-14 text-lg shadow-sm"
              >
                {number}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={checkAnswer}
              className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl border border-blue-800 px-5 py-3 min-h-14 w-full font-bold transition-colors"
            >
              Cek Jawaban
            </button>
           {/*  <button
              onClick={resetQuiz}
              className="bg-rose-600 rounded-md border-2 border-white px-5 py-1 h-[11.7rem] w-60"
            >
              Ulang Kuis
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
