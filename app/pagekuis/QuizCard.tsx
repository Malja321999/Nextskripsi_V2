import React from "react";
import { MdNavigateBefore, MdNavigateNext } from "react-icons/md";
import Image from "next/image";

const QuizCard = ({
  UbahcurrentQuestionsNext,
  UbahcurrentQuestionsPrev,
  index,
  questions,
  userAnswers,
  handleAnswerChange,
  TotalQuestion,
}: any) => {
  return (
    <div className="w-full min-w-0">
      <div key={index}>
        <h3 className="mb-5 text-base font-bold leading-7 text-[#17366f] sm:text-lg">
          {questions[index].question}{" "}
          {questions[index].g && (
            <span className="my-3 w-full rounded-xl border border-blue-200 bg-white p-3 font-bold text-center">
              <Image
                width={800}
                height={300}
                className="h-auto max-w-full"
                src={"/g6.png"}
                alt="g6"
              />
            </span>
          )}
        </h3>
        {questions[index].options.map((option: string, optionIndex: number) => (
          <div key={optionIndex} className="mt-2 flex w-full items-center gap-3 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm text-[#244477] transition hover:border-blue-300 hover:bg-blue-50 sm:text-base">
            <input
              className="h-5 w-5 shrink-0 accent-blue-700"
              type="radio"
              id={`${index}-${optionIndex}`}
              name={`question-${index}`}
              value={option}
              checked={userAnswers[index] === option}
              onChange={() =>
                handleAnswerChange({ index, selectedOption: option })
              }
            />
            <label className="min-w-0 flex-1 cursor-pointer leading-6" htmlFor={`${index}-${optionIndex}`}>{option}</label>
          </div>
        ))}
      </div>

      {/* Next button */}
      <div className="mt-6 flex w-full items-center justify-between gap-3 text-sm font-bold text-white">
        {index > 0 ? (
          <button
            onClick={() => UbahcurrentQuestionsPrev()}
            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-blue-700 px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
          >
            <span className="-left-1 relative">
              <><MdNavigateBefore size={20} /> Sebelumnya</>
            </span>
          </button>
        ) : (
          <div></div>
        )}
        {/* Next button */}
        {index < TotalQuestion - 1 ? (
          <button
            onClick={() => UbahcurrentQuestionsNext()}
            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-blue-700 px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
          >
            <span className="inline-flex items-center gap-1">Selanjutnya <MdNavigateNext size={20} /></span>
          </button>
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
