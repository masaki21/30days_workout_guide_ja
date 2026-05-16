import Link from "next/link";

export default function PageNavigation({ prev, next }) {
  return (
    <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-200">
      <div className="flex-1 pr-2">
        {prev && (
          <Link
            href={prev.href}
            className="flex items-center justify-center w-full py-3 px-2 bg-white text-slate-600 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors text-xs sm:text-sm font-bold shadow-sm h-full"
          >
            <span className="mr-1 sm:mr-2">←</span> {prev.label}
          </Link>
        )}
      </div>
      <div className="flex-1 pl-2">
        {next && (
          <Link
            href={next.href}
            className="flex items-center justify-center w-full py-3 px-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-xs sm:text-sm font-bold shadow-sm h-full"
          >
            {next.label} <span className="ml-1 sm:ml-2">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
