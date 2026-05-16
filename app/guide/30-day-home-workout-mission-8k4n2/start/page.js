import GuideShell from "@/app/guide/GuideShell";
import { ProgressBar, ContinueButton } from "@/app/guide/ProgressComponents";
import { guideContent } from "@/app/guide/guide-content";
import PageNavigation from "@/app/guide/PageNavigation";
import Image from "next/image";

export const metadata = {
  title: "スタート - 30日間自宅筋トレガイド",
  robots: "noindex, nofollow",
};

export default function StartPage() {
  return (
    <GuideShell>
      <div className="glass-card mb-8 text-center animate-fade-in">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <Image
            src={guideContent.welcome.coachImage}
            alt="Coach"
            fill
            className="object-contain"
          />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 mb-3">
          {guideContent.welcome.title}
        </h2>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          {guideContent.welcome.description}
        </p>
        
        <div className="bg-slate-50 rounded-xl p-4 text-left border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-2">現在の進捗</h3>
          <ProgressBar />
          <ContinueButton />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-4 px-1">使い方（3ステップ）</h3>
        <div className="grid gap-4">
          <div className="glass-card flex items-start gap-4">
            <div className="text-3xl">📱</div>
            <div>
              <h4 className="font-bold text-slate-700">1. メニューを開く</h4>
              <p className="text-xs text-slate-500 mt-1">今日のメニュー（WeekとDay）を開きます。内容はすべて決まっています。</p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-4">
            <div className="text-3xl">🔥</div>
            <div>
              <h4 className="font-bold text-slate-700">2. トレーニングを実施</h4>
              <p className="text-xs text-slate-500 mt-1">指定された回数と休憩を守って実施します。キツければ「軽め」でもOK！</p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-4">
            <div className="text-3xl">✅</div>
            <div>
              <h4 className="font-bold text-slate-700">3. 記録をつける</h4>
              <p className="text-xs text-slate-500 mt-1">「完璧！」「軽めで完了」「お休み」のボタンを押して、今日の記録を残します。</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-lg font-bold text-slate-800 mb-4 px-1 flex items-center gap-2">
          <span>⏰</span> 成功の鍵：いつやるか決めよう！
        </h3>
        <div className="glass-card bg-orange-50 border-orange-200 p-5 shadow-sm">
          <p className="text-sm text-slate-700 leading-relaxed font-medium mb-4">
            トレーニングを「歯磨き」と同じレベルの習慣にするのが継続の秘訣です。「仕事から帰ったらすぐ」「お風呂の前に」など、<strong>『〇〇の時にやる』</strong>というマイルールを今ここで決定しましょう！
          </p>
          <div className="bg-white p-4 rounded-xl border border-orange-100 flex items-center justify-center shadow-inner">
            <span className="font-bold text-orange-700 text-sm md:text-base tracking-wide">
              私は毎日 <span className="underline decoration-orange-300 underline-offset-4 px-2 text-slate-400">　　　　　</span> の時にやります！
            </span>
          </div>
        </div>
      </div>
      
      <PageNavigation 
        next={{ href: "/guide/30-day-home-workout-mission-8k4n2/exercise-guide", label: "ガイド" }}
      />
    </GuideShell>
  );
}
