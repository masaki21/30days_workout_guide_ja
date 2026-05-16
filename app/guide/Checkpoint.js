"use client";

import { useState } from "react";
import Image from "next/image";

export default function Checkpoint({ title, description, questions, imageSrc }) {
  const [checkedItems, setCheckedItems] = useState(
    new Array(questions.length).fill(false)
  );

  const allChecked = checkedItems.length > 0 && checkedItems.every((item) => item === true);

  const toggleCheck = (index) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = !newCheckedItems[index];
    setCheckedItems(newCheckedItems);
  };

  return (
    <div className="mt-12 mb-8 bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-sm">
      <div className="mb-6 text-center">
        {imageSrc && (
          <div className="relative w-28 h-28 mx-auto mb-4 drop-shadow-sm">
            <Image
              src={imageSrc}
              alt="Character"
              fill
              className="object-contain"
            />
          </div>
        )}
        <h3 className="text-xs font-black text-emerald-600 tracking-wider mb-2 uppercase">Checkpoint</h3>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 leading-tight">{title}</h2>
        {description && <p className="text-sm text-slate-600 font-medium">{description}</p>}
      </div>

      <div className="space-y-3">
        {questions.map((question, idx) => {
          const isChecked = checkedItems[idx];
          return (
            <div
              key={idx}
              onClick={() => toggleCheck(idx)}
              className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                isChecked
                  ? "bg-emerald-50 border-emerald-300 shadow-sm"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div 
                className={`w-6 h-6 shrink-0 rounded flex items-center justify-center transition-colors duration-300 ${
                  isChecked ? "bg-emerald-500" : "bg-slate-200"
                }`}
              >
                {isChecked && (
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span
                className={`text-sm font-bold transition-colors duration-300 ${
                  isChecked ? "text-emerald-900" : "text-slate-700"
                }`}
              >
                {question}
              </span>
            </div>
          );
        })}
      </div>

      <div className={`mt-6 overflow-hidden transition-all duration-500 ease-out ${allChecked ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="text-center bg-yellow-50 rounded-2xl p-4 border-2 border-yellow-300 transform scale-100 transition-transform">
          <div className="text-3xl mb-1">🎉</div>
          <p className="font-black text-yellow-800 tracking-wide text-lg">
            STAGE CLEARED!
          </p>
          <p className="text-xs font-bold text-yellow-700 mt-1">下のボタンから次へ進みましょう</p>
        </div>
      </div>
    </div>
  );
}
