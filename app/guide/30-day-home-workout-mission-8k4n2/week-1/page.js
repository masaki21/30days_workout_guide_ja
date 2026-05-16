import GuideShell from "@/app/guide/GuideShell";
import { ProgressButtons } from "@/app/guide/ProgressComponents";
import { guideContent } from "@/app/guide/guide-content";
import Image from "next/image";
import PageNavigation from "@/app/guide/PageNavigation";
import Checkpoint from "@/app/guide/Checkpoint";

export const metadata = {
  title: "Week 1 - 30日間自宅筋トレガイド",
  robots: "noindex, nofollow",
};

export default function Week1Page() {
  const weekData = guideContent.weeks.find((w) => w.id === "week-1");

  return (
    <GuideShell>
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">{weekData.title}</h2>
        <p className="text-sm text-slate-600">{weekData.description}</p>
      </div>

      <div className="space-y-8">
        {weekData.days.map((day) => (
          <div key={`day-${day.day}`} id={`day-${day.day}`} className="glass-card scroll-mt-24">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-lg font-bold text-slate-800">Day {day.day}</h3>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                {day.type}
              </span>
            </div>

            {day.exercises.length > 0 ? (
              <div className="space-y-6">
                {day.exercises.map((ex, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white border border-slate-200 shrink-0">
                      <Image
                        src={ex.img}
                        alt={ex.name}
                        fill
                        className="object-cover"
                        unoptimized // For GIFs
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 text-sm">{ex.name}</h4>
                      <p className="text-blue-600 font-bold text-xs mt-1 bg-blue-50 inline-block px-2 py-0.5 rounded">
                        {ex.reps}
                      </p>
                      <p className="text-slate-500 text-xs mt-1">{ex.cue}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-4 text-center">
                <div className="text-4xl mb-2">☕️</div>
                <p className="text-sm text-slate-600 font-medium">{day.rest}</p>
              </div>
            )}

            {day.exercises.length > 0 && (
              <div className="mt-6 bg-slate-50 rounded-lg p-3 text-sm text-slate-600 text-center border border-slate-100">
                <span className="font-bold">休憩目安:</span> {day.rest}
              </div>
            )}

            {/* Client Component for localStorage progress tracking */}
            {day.exercises.length > 0 && <ProgressButtons dayNum={day.day} />}
          </div>
        ))}
      </div>

      <Checkpoint 
        title="Week 1 クリア！"
        imageSrc="/character/checkPoint.png"
        description="最初の1週間、お疲れ様でした。次の週へ進む前に、以下のチェックポイントをタップして振り返りましょう！"
        questions={[
          "回数よりも「筋肉に効いている感覚」を優先してできた",
          "筋肉痛になった（または体が少し軽く感じるようになった）",
          "完璧じゃなくても、まずは最初の1週間を乗り切れた！"
        ]}
      />
      <PageNavigation 
        prev={{ href: "/guide/30-day-home-workout-mission-8k4n2/exercise-guide", label: "ガイド" }}
        next={{ href: "/guide/30-day-home-workout-mission-8k4n2/week-2", label: "Week 2" }}
      />
    </GuideShell>
  );
}
