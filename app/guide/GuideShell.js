"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GuideShell({ children }) {
  const pathname = usePathname();
  const basePath = "/guide/30-day-home-workout-mission-8k4n2";

  const navLinks = [
    { name: "スタート", path: `${basePath}/start` },
    { name: "ガイド", path: `${basePath}/exercise-guide` },
    { name: "W1", path: `${basePath}/week-1` },
    { name: "W2", path: `${basePath}/week-2` },
    { name: "W3", path: `${basePath}/week-3` },
    { name: "W4", path: `${basePath}/week-4` },
    { name: "最終", path: `${basePath}/final-trial` },
    { name: "Next", path: `${basePath}/next-steps` },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      {/* Sticky Header Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="guide-container py-3">
          <h1 className="text-center font-bold text-lg tracking-tight">30日間自宅筋トレガイド</h1>
          <nav className="flex items-center justify-between mt-3 overflow-x-auto pb-1 gap-2 hide-scrollbar">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="guide-container mt-6">
        {children}
      </main>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
