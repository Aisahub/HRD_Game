import Link from "next/link";
import Button from "@/components/Button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center overflow-hidden relative">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] -z-10 animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[100px] -z-10 animate-pulse-glow" style={{ animationDelay: "1s" }} />

      <div className="mb-12 relative z-10">
        <h1 className="text-7xl md:text-9xl font-black font-gaming text-transparent bg-clip-text bg-gradient-to-br from-white via-purple-200 to-purple-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)] mb-4 tracking-tighter">
          ONBOARDING<br/>JOURNEY
        </h1>
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-6" />
        <p className="text-xl md:text-2xl text-blue-200 font-light tracking-wide max-w-md mx-auto leading-relaxed">
          새로운 동료와 함께하는 성장의 시간<br/>
          <span className="font-bold text-white">당신의 모험이 시작됩니다</span>
        </p>
      </div>

      <div className="space-y-6 relative z-10 w-full max-w-xs mx-auto">
        <Link href="/login" className="block w-full">
          <Button className="w-full text-lg py-5 shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] border-t border-white/20">
            START ADVENTURE
          </Button>
        </Link>
        
        <div className="text-xs text-slate-500 font-mono">
          PRESS START TO BEGIN YOUR JOURNEY
        </div>
      </div>
    </main>
  );
}
