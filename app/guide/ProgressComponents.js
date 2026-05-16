"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function ProgressButtons({ dayNum }) {
  const [status, setStatus] = useState("");
  const key = `homeWorkoutGuide:v1:day:${dayNum}`;

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) setStatus(saved);
  }, [key]);

  const handleStatus = (newStatus) => {
    if (status === newStatus) {
      localStorage.removeItem(key);
      setStatus("");
    } else {
      localStorage.setItem(key, newStatus);
      setStatus(newStatus);
    }
    window.dispatchEvent(new Event("guide-progress-updated"));
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      <p className="text-sm font-semibold text-slate-500 mb-1">本日の記録</p>
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => handleStatus("done")}
          className={`py-2 px-1 text-xs font-bold rounded-lg transition-colors border-2 ${
            status === "done"
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
          }`}
        >
          🔵 完璧！
        </button>
        <button
          onClick={() => handleStatus("light")}
          className={`py-2 px-1 text-xs font-bold rounded-lg transition-colors border-2 ${
            status === "light"
              ? "bg-green-500 text-white border-green-500"
              : "bg-white text-slate-600 border-slate-200 hover:border-green-300"
          }`}
        >
          🟢 軽めで完了
        </button>
        <button
          onClick={() => handleStatus("skipped")}
          className={`py-2 px-1 text-xs font-bold rounded-lg transition-colors border-2 ${
            status === "skipped"
              ? "bg-slate-500 text-white border-slate-500"
              : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
          }`}
        >
          ⚪️ お休み
        </button>
      </div>
    </div>
  );
}

export function ProgressBar() {
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const calc = () => {
      let count = 0;
      for (let i = 1; i <= 30; i++) {
        if (localStorage.getItem(`homeWorkoutGuide:v1:day:${i}`)) {
          count++;
        }
      }
      setCompleted(count);
    };
    calc();
    window.addEventListener("guide-progress-updated", calc);
    return () => window.removeEventListener("guide-progress-updated", calc);
  }, []);

  const progress = Math.round((completed / 30) * 100);

  return (
    <div className="w-full mt-2 mb-6">
      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div
          className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-right text-xs text-slate-500 mt-2">{completed} / 30 日完了</p>
    </div>
  );
}

export function ContinueButton() {
  const [nextWeek, setNextWeek] = useState("week-1");
  const [nextWeekLabel, setNextWeekLabel] = useState("Week 1");
  const [hasStarted, setHasStarted] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const calc = () => {
      let started = false;
      let contiguousLastDay = 0;

      for (let i = 1; i <= 30; i++) {
        if (localStorage.getItem(`homeWorkoutGuide:v1:day:${i}`)) {
          started = true;
        }
      }
      
      for (let i = 1; i <= 30; i++) {
        if (!localStorage.getItem(`homeWorkoutGuide:v1:day:${i}`)) {
          break;
        }
        contiguousLastDay = i;
      }

      setHasStarted(started);

      const nextDay = contiguousLastDay + 1 > 30 ? 30 : contiguousLastDay + 1;
      let weekStr = "week-1";
      let weekLabel = "Week 1";
      
      if (nextDay >= 1 && nextDay <= 7) {
        weekStr = "week-1";
        weekLabel = "Week 1";
      } else if (nextDay >= 8 && nextDay <= 14) {
        weekStr = "week-2";
        weekLabel = "Week 2";
      } else if (nextDay >= 15 && nextDay <= 21) {
        weekStr = "week-3";
        weekLabel = "Week 3";
      } else if (nextDay >= 22 && nextDay <= 28) {
        weekStr = "week-4";
        weekLabel = "Week 4";
      } else {
        weekStr = "final-trial";
        weekLabel = "最終";
      }

      setNextWeek(weekStr);
      setNextWeekLabel(weekLabel);
    };
    calc();
    window.addEventListener("guide-progress-updated", calc);
    return () => window.removeEventListener("guide-progress-updated", calc);
  }, []);

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    for (let i = 1; i <= 30; i++) {
      localStorage.removeItem(`homeWorkoutGuide:v1:day:${i}`);
    }
    window.dispatchEvent(new Event("guide-progress-updated"));
    setConfirmReset(false);
  };

  return (
    <div className="flex flex-col items-center mt-4">
      <Link 
        href={`/guide/30-day-home-workout-mission-8k4n2/${nextWeek}`}
        className="btn btn-primary w-full shadow-md text-center"
      >
        {hasStarted ? `▶ 続きから始める（${nextWeekLabel}へ）` : `▶ ${nextWeekLabel}から始める`}
      </Link>
      
      {hasStarted && (
        <button 
          onClick={handleReset}
          className={`mt-4 text-xs font-medium underline transition-colors ${
            confirmReset ? "text-red-500 font-bold" : "text-slate-400 hover:text-red-500"
          }`}
        >
          {confirmReset ? "⚠️ もう一度押して全データを消去" : "↻ 進捗をリセットして最初から"}
        </button>
      )}
    </div>
  );
}
