"use client";
import { useState } from "react";

export default function Quiz() {
  const [numbers, setNumbers] = useState([-12, 7, 0, 6, -3, 25, -2]);
  const [positiveNumbers, setPositiveNumbers] = useState<number[]>([]);
  const [negativeNumbers, setNegativeNumbers] = useState<number[]>([]);

  const checkAnswer = () => {
    // Correct answers
    const correctPositive = [6, 7, 25];
    const correctNegative = [-12, -3, -2];

    // Check if answers match
    const isPositiveCorrect =
      positiveNumbers.length === correctPositive.length &&
      positiveNumbers.every((val) => correctPositive.includes(val));
    const isNegativeCorrect =
      negativeNumbers.length === correctNegative.length &&
      negativeNumbers.every((val) => correctNegative.includes(val));

    if (isPositiveCorrect && isNegativeCorrect) {
      alert("Jawaban Benar!");
    } else {
      alert("Jawaban Salah, Coba lagi!");
      resetQuiz();
    }
  };

  const resetQuiz = () => {
    setNumbers([-12, 7, 0, 6, -3, 25, -2]);
    setPositiveNumbers([]);
    setNegativeNumbers([]);
  };

  const handleDragStart = (e: any, number: number, origin: string) => {
    e.dataTransfer.setData("number", number);
    e.dataTransfer.setData("origin", origin);
  };

  const handleDrop = (e: any, target: string) => {
    const number = +e.dataTransfer.getData("number");
    const origin = e.dataTransfer.getData("origin");

    if (target === "positive" && origin === "numbers") {
      setPositiveNumbers((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (target === "negative" && origin === "numbers") {
      setNegativeNumbers((prev) => [...prev, number]);
      setNumbers((prev) => prev.filter((num) => num !== number));
    } else if (
      (target === "numbers" && origin === "positive") ||
      origin === "negative"
    ) {
      setNumbers((prev) => [...prev, number]);
      setPositiveNumbers((prev) => prev.filter((num) => num !== number));
      setNegativeNumbers((prev) => prev.filter((num) => num !== number));
    }
  };

  const handleDragOver = (e: any) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] w-full flex flex-col items-center justify-start bg-slate-50 px-3 py-8 sm:px-6">
      <div className="w-full max-w-6xl p-4 sm:p-6 bg-white border border-blue-100 shadow-lg rounded-2xl">
        <div
          onDrop={(e) => handleDrop(e, "numbers")}
          onDragOver={handleDragOver}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-4 p-4 bg-blue-50 border border-blue-100 rounded-xl w-full min-h-32"
        >
          {numbers.map((number, index) => (
            <div
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, number, "numbers")}
              className="p-3 bg-blue-700 text-white rounded-xl cursor-grab active:cursor-grabbing text-center w-full min-h-11 flex items-center justify-center shadow-sm"
            >
              {number}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mb-4 gap-3">
          <div
            onDrop={(e) => handleDrop(e, "negative")}
            onDragOver={handleDragOver}
            className="p-4 bg-blue-50 border-2 border-dashed border-blue-300 text-blue-950 rounded-xl min-h-36 w-full"
          >
            Taruh Bilangan Negatif Disini
            <div className="flex flex-wrap gap-2">
              {negativeNumbers.map((number, index) => (
                <div
                  key={index}
                  draggable
                  onDragStart={(e) => handleDragStart(e, number, "negative")}
                  className="p-2 bg-gray-700 rounded cursor-pointer"
                >
                  {number}
                </div>
              ))}
            </div>
          </div>
          <div
            onDrop={(e) => handleDrop(e, "positive")}
            onDragOver={handleDragOver}
            className="p-4 bg-sky-50 border-2 border-dashed border-sky-300 text-blue-950 rounded-xl min-h-36 w-full"
          >
            Taruh Bilangan Positif Disini
            <div className="flex flex-wrap gap-2">
              {positiveNumbers.map((number, index) => (
                <div
                  key={index}
                  draggable
                  onDragStart={(e) => handleDragStart(e, number, "positive")}
                  className="p-2 bg-red-300 rounded cursor-pointer"
                >
                  {number}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={checkAnswer}
            className="px-4 py-2 mt-2 bg-purple-600 text-white rounded shadow"
          >
            Cek Jawaban
          </button>
          {/* <button
            onClick={resetQuiz}
            className="px-4 py-2 mt-2 bg-rose-600 text-white rounded shadow"
          >
            Coba Lagi
          </button> */}
        </div>
      </div>
    </div>
  );
}
