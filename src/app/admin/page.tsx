"use client";

import { useState, useEffect, useCallback } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Skeleton from "@/components/Skeleton";
import NavBar from "@/components/NavBar";
import { useToast } from "@/components/ToastProvider";

type ApprovalItem = {
  rowNumber: number;
  missionTitle: string;
  userId: string;
  status: string;
  note: string;
};

export default function AdminPage() {
  const { showToast } = useToast();

  const [approvals, setApprovals] = useState<ApprovalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [processingId, setProcessingId] = useState<number | null>(null);

  const [statusFilter, setStatusFilter] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchApprovals = useCallback(async () => {
    try {
      setLoading(true);
      setForbidden(false);
      const params = new URLSearchParams();
      if (statusFilter !== "전체") {
        params.append("status", statusFilter);
      }
      if (searchQuery) {
        params.append("query", searchQuery);
      }

      const res = await fetch(`/api/admin/approvals?${params.toString()}`);

      if (res.status === 403) {
        setForbidden(true);
        setApprovals([]);
        showToast("관리자만 접근 가능합니다", "error");
        return;
      }

      if (!res.ok) {
        throw new Error("Failed to fetch approvals");
      }

      const data = await res.json();
      setApprovals(data.approvals || []);
    } catch (error) {
      console.error("Error fetching approvals:", error);
      showToast("데이터를 불러오는데 실패했습니다", "error");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, searchQuery, showToast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchApprovals();
    }, 500);
    return () => clearTimeout(timer);
  }, [fetchApprovals]);

  const handleApprove = async (rowNumber: number) => {
    if (processingId) return;
    
    try {
      setProcessingId(rowNumber);
      const res = await fetch("/api/admin/approvals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rowNumber,
          status: "승인완료",
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to approve");
      }

      showToast("승인이 완료되었습니다", "success");
      fetchApprovals();
    } catch (error) {
      console.error("Error approving:", error);
      showToast("승인 처리에 실패했습니다", "error");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen pb-24 pt-8 px-4 max-w-md mx-auto">
      <h1 className="text-3xl font-bold font-gaming text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-8 text-center animate-pulse-glow">
        관리자 승인 관리
      </h1>

      <div className="glass-panel p-4 rounded-xl mb-6 space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2">상태 필터</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full glass-input px-4 py-3 rounded-xl focus:ring-2 focus:ring-purple-500 text-white"
          >
            <option value="전체" className="text-black">전체</option>
            <option value="승인요청" className="text-black">승인요청</option>
            <option value="승인완료" className="text-black">승인완료</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2">검색</label>
          <input
            type="text"
            placeholder="미션명 또는 아이디 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass-input px-4 py-3 rounded-xl focus:ring-2 focus:ring-purple-500 placeholder-slate-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <>
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </>
        ) : forbidden ? (
          <div className="text-center py-10 text-slate-400 glass-panel rounded-2xl">
            관리자만 접근 가능합니다.
          </div>
        ) : approvals.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            데이터가 없습니다.
          </div>
        ) : (
          approvals.map((item) => (
            <Card key={item.rowNumber} className="relative overflow-hidden group">
              <div className="flex justify-between items-start mb-2">
                <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                  item.status === "승인완료" 
                    ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                    : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                }`}>
                  {item.status}
                </span>
                <span className="text-xs text-slate-500">#{item.rowNumber}</span>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-1">{item.missionTitle}</h3>
              <p className="text-sm text-slate-400 mb-4">User: {item.userId}</p>

              {item.note && (
                <div className="bg-black/30 p-3 rounded-lg mb-4 text-sm text-slate-300 break-all">
                  {item.note}
                </div>
              )}

              {item.status === "승인요청" && (
                <Button
                  onClick={() => handleApprove(item.rowNumber)}
                  disabled={!!processingId}
                  fullWidth
                  className={processingId === item.rowNumber ? "opacity-70 cursor-wait" : ""}
                >
                  {processingId === item.rowNumber ? "처리중..." : "승인하기"}
                </Button>
              )}
            </Card>
          ))
        )}
      </div>
      <NavBar />
    </div>
  );
}
