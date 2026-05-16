import GuideShell from "@/app/guide/GuideShell";
import PageNavigation from "@/app/guide/PageNavigation";
import Link from "next/link";

export const metadata = {
  title: "次のステップ - 30日間自宅筋トレガイド",
  robots: "noindex, nofollow",
};

export default function NextStepsPage() {
  return (
    <GuideShell currentPath="/guide/30-day-home-workout-mission-8k4n2/next-steps">
      <div className="mb-10 text-center animate-fade-in">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-4 tracking-tight">次のステップへ</h1>
        <p className="text-slate-600 font-medium leading-relaxed">
          30日間お疲れ様でした！基礎となる筋力と「続ける力」が身についた今、さらにレベルアップするための3つの選択肢をご紹介します。
        </p>
      </div>

      <div className="space-y-6 mb-12">
        {/* Step 1 */}
        <div className="glass-card bg-emerald-50 border-emerald-200 p-6 sm:p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-emerald-200">
              <span className="text-3xl">🔁</span>
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-emerald-900">2周目に突入する</h3>
              <p className="text-sm font-bold text-emerald-700">さらに高いレベルへ挑戦！</p>
            </div>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-6 font-medium">
            メニューは同じでも、<strong>「休憩時間を短くする」「ゆっくり動作する」「回数を増やす」</strong>といった工夫で、さらに上のレベルを目指せます。今のあなたなら、Day 1が全く違う感覚でできるはずです。
          </p>
          <Link href="/guide/30-day-home-workout-mission-8k4n2/start" className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            もう一度 Day 1 からスタート
          </Link>
        </div>

        {/* Step 2 */}
        <div className="glass-card bg-slate-50 border-slate-200 p-6 sm:p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-slate-200 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-slate-300">
              <span className="text-3xl">🏋️‍♂️</span>
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">新しい刺激を取り入れる</h3>
              <p className="text-sm font-bold text-slate-600">自重の基礎ができたあなたへ</p>
            </div>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-6 font-medium">
            正しいフォームが身についているため、ダンベルやトレーニングチューブを導入して、より強い負荷をかける準備が整っています。TikTokで実践的な動画を公開しています！
          </p>
          <a href="https://vt.tiktok.com/ZSxLJnbA7/" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-[#000000] hover:bg-[#333333] !text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            TikTokで次のメニューを見る
          </a>
        </div>

        {/* Step 3 */}
        <div className="glass-card bg-[#f8fcfb] border-[#aee2d6] p-6 sm:p-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-[#e6f7f3] rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-[#c4ebd8]">
              <span className="text-3xl">🥦</span>
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#114b3d]">食事・栄養の知識を深める</h3>
              <p className="text-sm font-bold text-[#2cb696]">体づくりの80%は食事で決まる</p>
            </div>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-6 font-medium">
            運動習慣がついた今、食事を見直すことでさらに劇的な変化が期待できます。鶏胸肉やサバなどの最適な摂り方や、科学的根拠に基づいた栄養知識をnoteで解説しています。
          </p>
          <a href="https://note.com/masaki_nutrition" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-[#2cb696] hover:bg-[#259b7f] !text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            noteで栄養知識を学ぶ
          </a>
        </div>
      </div>

      <PageNavigation 
        prev={{ href: "/guide/30-day-home-workout-mission-8k4n2/final-trial", label: "最終日" }}
        next={{ href: "/guide/30-day-home-workout-mission-8k4n2/start", label: "スタートへ" }}
      />
    </GuideShell>
  );
}
