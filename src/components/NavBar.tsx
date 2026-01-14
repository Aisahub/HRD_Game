"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path
      ? "text-white bg-purple-600 shadow-[0_0_15px_rgba(139,92,246,0.5)]"
      : "text-slate-400 hover:text-white hover:bg-white/10";
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 pt-4 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] glass-panel border-t border-white/10 z-50">
      <div className="max-w-md mx-auto flex justify-around">
        <Link
          href="/missions"
          className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${isActive(
            "/missions"
          )}`}
        >
          미션 목록
        </Link>
        <Link
          href="/my-stamps"
          className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${isActive(
            "/my-stamps"
          )}`}
        >
          나의 여정
        </Link>
        <Link
          href="/admin"
          className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${isActive(
            "/admin"
          )}`}
        >
          관리자
        </Link>
      </div>
    </nav>
  );
}
