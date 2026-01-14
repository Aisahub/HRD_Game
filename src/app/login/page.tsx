"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Card from "@/components/Card";

export default function LoginPage() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password }),
      });

      if (res.ok) {
        router.push("/missions");
      } else {
        const data = await res.json();
        setError(data.error || "인증에 실패했습니다");
      }
    } catch (err) {
      setError("시스템 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md" title="CREW LOGIN">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2 text-purple-300">
              사원번호 (Employee ID)
            </label>
            <input
              type="text"
              className="glass-input w-full p-3 rounded-lg"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="사원번호를 입력하세요"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold mb-2 text-purple-300">
              비밀번호 (Password)
            </label>
            <input
              type="password"
              className="glass-input w-full p-3 rounded-lg"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              required
            />
          </div>

          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500 text-red-200 rounded-lg text-sm text-center">
              {error}
            </div>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            className="mt-4"
          >
            {loading ? "자격 증명 확인 중..." : "시스템 접속"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
