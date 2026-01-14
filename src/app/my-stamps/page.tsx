"use client";

import { useEffect, useState } from "react";
import Card from "@/components/Card";
import NavBar from "@/components/NavBar";
import Skeleton from "@/components/Skeleton";

type MissionStatus = {
  missionTitle: string;
  status: string;
  note: string;
};

const Icons = {
  Check: ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ),
  Clock: ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  X: ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Trophy: ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Star: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
    </svg>
  )
};

const LEVELS = [
  { min: 0, title: "NEW RECRUIT", label: "신규 입사자", color: "from-blue-400 to-cyan-300" },
  { min: 3, title: "ROOKIE AGENT", label: "수습 사원", color: "from-green-400 to-emerald-300" },
  { min: 6, title: "ELITE EXPERT", label: "정직원", color: "from-purple-400 to-pink-300" },
  { min: 10, title: "MASTER LEGEND", label: "핵심 인재", color: "from-amber-300 to-yellow-500" },
];

export default function MyStampsPage() {
  const [statuses, setStatuses] = useState<MissionStatus[]>([]);
  const [loading, setLoading] = useState(true);
  
  const completedCount = statuses.filter(s => s.status.includes("완료")).length;
  const currentLevel = LEVELS.reduce((prev, curr) => completedCount >= curr.min ? curr : prev, LEVELS[0]);
  const nextLevel = LEVELS.find(l => l.min > completedCount) || LEVELS[LEVELS.length - 1];
  const progressToNext = nextLevel === currentLevel ? 100 : ((completedCount - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100;

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/my-status");
      if (res.ok) {
        const data = await res.json();
        setStatuses(data.statuses);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyles = (status: string) => {
    if (status.includes("완료")) return {
      icon: <Icons.Check className="w-5 h-5 text-green-950" />,
      bg: "bg-green-500",
      border: "border-green-500/50",
      text: "text-green-300",
      label: "Mission Clear"
    };
    if (status.includes("거절")) return {
      icon: <Icons.X className="w-5 h-5 text-red-950" />,
      bg: "bg-red-500",
      border: "border-red-500/50",
      text: "text-red-300",
      label: "Mission Failed"
    };
    return {
      icon: <Icons.Clock className="w-5 h-5 text-yellow-950" />,
      bg: "bg-yellow-500",
      border: "border-yellow-500/50",
      text: "text-yellow-300",
      label: "In Progress"
    };
  };

  return (
    <div className="min-h-screen pb-32 relative overflow-hidden">
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/40 via-slate-950 to-slate-950 -z-20" />
      <div className="fixed top-20 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] -z-10" />
      <div className="fixed bottom-20 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[100px] -z-10" />

      <header className="p-6 sticky top-0 z-40 glass-panel border-b border-white/10 mb-6 backdrop-blur-xl">
        <div className="flex justify-between items-end">
          <h1 className="text-3xl font-black font-gaming text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 tracking-widest drop-shadow-sm">
            MY JOURNEY
          </h1>
          <span className="text-xs font-mono text-slate-400 mb-1">EMP. ID: 2024-001</span>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-2xl space-y-8">
        <div className="relative group">
          <div className={`absolute inset-0 bg-gradient-to-r ${currentLevel.color} opacity-20 blur-xl group-hover:opacity-30 transition-opacity rounded-3xl`} />
          <Card className="relative overflow-hidden border-t border-white/20 !bg-slate-900/60 !backdrop-blur-xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-bold text-slate-400 tracking-widest mb-1">CURRENT RANK</p>
                <h2 className={`text-3xl md:text-4xl font-black font-gaming text-transparent bg-clip-text bg-gradient-to-r ${currentLevel.color}`}>
                  {currentLevel.title}
                </h2>
                <p className="text-sm text-slate-300 font-bold mt-1">{currentLevel.label}</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                <span className="text-2xl font-black text-white">{completedCount}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>XP PROGRESS</span>
                <span>{nextLevel === currentLevel ? "MAX LEVEL" : `NEXT: ${nextLevel.title}`}</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
                <div 
                  className={`h-full bg-gradient-to-r ${currentLevel.color} shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-1000 ease-out`}
                  style={{ width: `${progressToNext}%` }}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="flex items-center space-x-4 px-2">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent flex-1" />
          <span className="font-gaming text-xs text-slate-500 tracking-widest">MISSION LOG</span>
          <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent flex-1" />
        </div>

        <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-gradient-to-b before:from-purple-500/50 before:via-slate-700 before:to-transparent">
          {loading ? (
             [1, 2, 3].map((i) => (
              <div key={i} className="relative animate-pulse">
                <div className="absolute -left-[29px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700" />
                <div className="glass-panel p-4 rounded-xl space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))
          ) : statuses.length === 0 ? (
            <div className="relative">
              <div className="absolute -left-[29px] w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-500" />
              </div>
              <div className="glass-panel p-8 text-center rounded-2xl border-dashed border-slate-700">
                <p className="text-slate-400 mb-2 font-gaming">NO DATA FOUND</p>
                <p className="text-sm text-slate-500">아직 시작된 여정이 없습니다.</p>
              </div>
            </div>
          ) : (
            statuses.map((item, idx) => {
              const style = getStatusStyles(item.status);
              return (
                <div key={idx} className="relative group">
                  <div className={`absolute -left-[29px] top-4 w-6 h-6 rounded-full ${style.bg} border-2 border-slate-900 shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center z-10 ring-4 ring-slate-900 transition-transform group-hover:scale-110`}>
                    {style.icon}
                  </div>
                  
                  <Card className="hover:bg-white/5 transition-all duration-300 !p-5 group-hover:translate-x-1 border-l-4" style={{ borderLeftColor: statusToColor(item.status) }}>
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 ${style.text} border border-white/5`}>
                            {style.label}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">MISSION #{idx + 1}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2 truncate group-hover:text-purple-300 transition-colors">
                          {item.missionTitle}
                        </h3>
                        {item.note && (
                          <div className="bg-slate-900/50 p-3 rounded-lg border border-white/5">
                            <p className="text-xs text-slate-400 leading-relaxed break-words">
                              "{item.note}"
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })
          )}
        </div>
      </main>

      <NavBar />
    </div>
  );
}

function statusToColor(status: string) {
  if (status.includes("완료")) return "#22c55e";
  if (status.includes("거절")) return "#ef4444";
  return "#eab308";
}
