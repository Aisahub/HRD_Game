"use client";

import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import NavBar from "@/components/NavBar";
import Skeleton from "@/components/Skeleton";
import { useToast } from "@/components/ToastProvider";

type Mission = {
  title: string;
  description: string;
};

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  
  const [activeMission, setActiveMission] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    try {
      const res = await fetch("/api/missions");
      if (res.ok) {
        const data = await res.json();
        setMissions(data.missions);
      }
      } catch (err) {
      console.error(err);
      showToast("퀘스트 목록 로딩 실패", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (missionTitle: string) => {
    if (!note.trim()) {
      showToast("수행 내용을 입력해주세요.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/missions/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionTitle, note }),
      });
      
      if (res.ok) {
        showToast("미션 완료 보고가 성공적으로 전송되었습니다.", "success");
        setActiveMission(null);
        setNote("");
      } else {
        showToast("보고 전송 실패", "error");
      }
    } catch (err) {
      showToast("네트워크 오류가 발생했습니다.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pb-32">
      <header className="p-6 sticky top-0 z-40 glass-panel border-b border-white/10 mb-6 backdrop-blur-xl">
        <h1 className="text-2xl font-black font-gaming text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 tracking-wider">
          ASSIGNED QUESTS
        </h1>
      </header>

      <main className="container mx-auto px-4 max-w-2xl space-y-6">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/5">
                <div className="flex justify-between mb-4">
                  <Skeleton className="h-8 w-1/3" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-6" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : (
          missions.map((mission, idx) => (
            <Card key={idx} className="group hover:border-purple-500/50 transition-all duration-300 hover:bg-white/5">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold font-gaming text-white group-hover:text-purple-300 transition-colors">
                  {mission.title}
                </h3>
                <span className="bg-purple-900/50 border border-purple-500/30 text-purple-200 text-xs px-2 py-1 rounded font-mono">
                  QUEST {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              
              <p className="text-slate-300 mb-6 leading-relaxed">
                {mission.description}
              </p>

              {activeMission === mission.title ? (
                <div className="mt-4 bg-black/40 p-4 rounded-xl border border-purple-500/30 animate-in fade-in slide-in-from-top-2">
                  <textarea
                    className="glass-input w-full p-3 rounded-lg mb-3 h-24 text-sm resize-none"
                    placeholder="수행한 퀘스트 내용과 증빙 자료를 입력하세요..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      className="flex-1 py-2 text-sm"
                      onClick={() => handleRequest(mission.title)}
                      disabled={submitting}
                    >
                      {submitting ? "보고서 전송 중..." : "결과 보고"}
                    </Button>
                    <button
                      className="px-4 py-2 rounded-xl text-slate-400 hover:bg-white/10 text-sm font-bold border border-transparent hover:border-white/10 transition-colors"
                      onClick={() => setActiveMission(null)}
                    >
                      취소
                    </button>
                  </div>
                </div>
              ) : (
                <Button
                  className="w-full py-2 text-sm"
                  onClick={() => setActiveMission(mission.title)}
                >
                  미션 시작하기
                </Button>
              )}
            </Card>
          ))
        )}
      </main>

      <NavBar />
    </div>
  );
}
