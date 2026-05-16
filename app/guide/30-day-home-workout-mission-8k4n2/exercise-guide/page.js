import GuideShell from "@/app/guide/GuideShell";
import Image from "next/image";
import PageNavigation from "@/app/guide/PageNavigation";

export const metadata = {
  title: "エクササイズガイド - 30日間自宅筋トレガイド",
  robots: "noindex, nofollow",
};

const exercises = [
  { name: "膝つきプッシュアップ", img: "/gif/KneePushUp.gif", cue: "膝をついて、胸を床に近づけるように深く下ろします。" },
  { name: "プッシュアップ", img: "/gif/PushUp.gif", cue: "体幹をまっすぐ保ち、胸を床に近づけます。" },
  { name: "ダイヤモンドプッシュアップ", img: "/gif/DiamondPushUp.gif", cue: "両手で三角形を作り、胸の中心に向かって下ろします。" },
  { name: "パイクプッシュアップ", img: "/gif/PikePushUp.gif", cue: "お尻を高く上げ、頭を床に向かって下ろします。肩に効きます。" },
  { name: "フロントアームプッシュアップ", img: "/gif/FrontArmPushUp.gif", cue: "肘を後ろに引きながら下ろし、二の腕を意識します。" },
  { name: "スクワット", img: "/gif/Squat.gif", cue: "お尻を後ろに引くように沈み込み、膝がつま先より前に出ないようにします。" },
  { name: "ワイドスクワット", img: "/gif/WideSquat.gif", cue: "足を肩幅より広く開き、内ももを意識して沈み込みます。" },
  { name: "スプリットスクワット", img: "/gif/SplitSquat.gif", cue: "片足を前に出し、背筋を伸ばしたまま真下に沈み込みます。" },
  { name: "クランチ", img: "/gif/Crunch.gif", cue: "おへそを覗き込むように、腹筋の上部をギューっと縮めます。" },
  { name: "レッグレイズ", img: "/gif/LegRaise.gif", cue: "お尻が床から少し浮くまで脚を上げ、ゆっくり下ろします。" },
  { name: "サイクリング（腹筋）", img: "/gif/Cycling.gif", cue: "自転車を漕ぐように足を回し、対角線の肘と膝を近づけます。" },
  { name: "バックエクステンション", img: "/gif/BackExtension.gif", cue: "うつ伏せから上体を起こします。腰を反りすぎないように注意。" },
  { name: "スーパーマン", img: "/gif/Superman.gif", cue: "手足を同時に浮かせてキープ。背中全体とヒップに効きます。" },
];

export default function ExerciseGuidePage() {
  return (
    <GuideShell>
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">エクササイズガイド</h2>
        <p className="text-sm text-slate-600">
          各種目の正しい動きと、初心者が意識すべきポイント（ワンポイントアドバイス）をまとめました。<br/>
          <span className="text-blue-600 font-medium mt-1 inline-block">※GIF画像が見にくい場合は、スマホの画面を拡大（ピンチアウト）してご覧ください。</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exercises.map((ex, idx) => (
          <div key={idx} className="glass-card flex flex-col items-center text-center p-4">
            <div className="relative w-full aspect-video bg-white rounded-lg overflow-hidden border border-slate-200 mb-3">
              <Image
                src={ex.img}
                alt={ex.name}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <h3 className="font-bold text-slate-800 text-base mb-1">{ex.name}</h3>
            <p className="text-sm text-slate-600">{ex.cue}</p>
          </div>
        ))}
      </div>
      <PageNavigation 
        prev={{ href: "/guide/30-day-home-workout-mission-8k4n2/start", label: "スタートに戻る" }}
        next={{ href: "/guide/30-day-home-workout-mission-8k4n2/week-1", label: "Week 1" }}
      />
    </GuideShell>
  );
}
