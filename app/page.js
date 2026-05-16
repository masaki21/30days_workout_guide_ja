import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "30日間自宅筋トレガイド | 迷わず習慣化する究極のプログラム",
  description: "「何回やればいい？」「休憩時間は？」もう迷いません。1日20分、完全指定のメニューに従うだけで30日後には新しい自分に。",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200 overflow-x-hidden">
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 4s ease-in-out 2s infinite;
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/90 z-0"></div>
        {/* Optional decorative background pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        {/* Character: action.png peeking from right */}
        <div className="hidden md:block absolute bottom-0 right-10 lg:right-20 z-10 animate-float-delayed opacity-90 pointer-events-none">
          <Image src="/character/action.png" alt="Coach Action" width={250} height={250} className="object-contain drop-shadow-2xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-24 sm:pt-32 sm:pb-32 text-center md:text-left">
          <div className="inline-block bg-blue-600 text-white font-bold px-4 py-1.5 rounded-full text-sm mb-6 animate-fade-in mx-auto md:mx-0">
            自宅トレ専用・買い切りガイド
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            1日20分、自宅がジムになる。<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              30日間でカラダと習慣を変える。
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed mx-auto md:mx-0">
            「何から始めればいいかわからない」は今日で終わり。今日やるべきメニュー、回数、休憩時間、フォーム...すべてが一つにまとまった究極のプログラム。
          </p>
          <div className="flex justify-center md:justify-start">
            <a href="#pricing" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg py-4 px-10 rounded-full transition-all shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1 z-20">
              今すぐ30日の挑戦を始める
            </a>
          </div>
          
          {/* Character: action.png for mobile */}
          <div className="md:hidden mt-12 flex justify-center animate-float pointer-events-none">
            <Image src="/character/action.png" alt="Coach Action" width={180} height={180} className="object-contain drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
            <div className="w-full text-center">
              <h2 className="text-3xl font-extrabold text-slate-800 mb-4">SNSで最も多く頂く質問です。</h2>
              <p className="text-slate-500 text-lg">自宅で筋トレを始めようと思った時、こんな壁にぶつかっていませんか？</p>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative">
              <div className="text-4xl mb-4">🤔</div>
              <h3 className="font-bold text-lg mb-2 text-slate-800">「何回やればいいの？」</h3>
              <p className="text-slate-600 text-sm leading-relaxed">自分に合った適切な回数やセット数がわからず、効果が出ているか不安になる。</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="font-bold text-lg mb-2 text-slate-800">「休憩時間は何秒？」</h3>
              <p className="text-slate-600 text-sm leading-relaxed">セット間のインターバルが長すぎたり短すぎたりして、トレーニングの質が落ちてしまう。</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative">
              <div className="text-4xl mb-4">📉</div>
              <h3 className="font-bold text-lg mb-2 text-slate-800">「メニューの組み方が不明」</h3>
              <p className="text-slate-600 text-sm leading-relaxed">毎日同じ部位をやっていいの？正しいローテーションが組めず、怪我や挫折の原因に。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-extrabold tracking-wider text-sm bg-blue-100 px-3 py-1 rounded-full">SOLUTION</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-6 mb-6">
              このガイドなら、<br className="sm:hidden"/>もう「迷うこと」はありません。
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              トレーニングで一番エネルギーを使うのは「メニューを考えること」です。本ガイドは、思考ゼロでただスマホを開いて従うだけで最高の結果が出るように設計されています。
            </p>
          </div>

          <div className="space-y-6 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-extrabold text-2xl shadow-inner">1</div>
              <div>
                <h3 className="font-bold text-xl mb-3 text-slate-800">回数・休憩時間をすべて明記</h3>
                <p className="text-slate-600 leading-relaxed">
                  「15回×2セット」「休憩60秒」など、具体的な数字をすべて指定。さらに、週が進むごとに徐々に回数が増える「プログレッシブ・オーバーロード」設計により、確実に筋力が向上します。
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-extrabold text-2xl shadow-inner">2</div>
              <div>
                <h3 className="font-bold text-xl mb-3 text-slate-800">完全指定の30日スケジュール</h3>
                <p className="text-slate-600 leading-relaxed">
                  上半身・下半身・背中の完璧なローテーションと休息日が組み込まれています。あなたが「今日何をやろう？」と悩む時間は0秒になります。
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-extrabold text-2xl shadow-inner">3</div>
              <div>
                <h3 className="font-bold text-xl mb-3 text-slate-800">正しいフォームがひと目でわかる</h3>
                <p className="text-slate-600 leading-relaxed">
                  すべての種目にGIF動画と的確なアドバイス（キュー）がついています。腰が浮かないか、どこに効かせるか、迷うことなく正しいフォームを習得できます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sneak Peek (Features) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-4">スマホアプリのような快適な操作性</h2>
            <p className="text-slate-500 text-lg">ブラウザで開くだけ。専用アプリのインストールは不要です。</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative">
              {/* Mockup Frame */}
              <div className="bg-slate-100 rounded-[2.5rem] p-4 shadow-2xl border-8 border-slate-800 relative mx-auto max-w-[320px] aspect-[9/19] overflow-hidden transform rotate-[-2deg] transition-transform hover:rotate-0 duration-500">
                <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 rounded-b-xl w-32 mx-auto z-20"></div>
                
                {/* Fake App UI */}
                <div className="bg-slate-50 h-full w-full rounded-[1.5rem] overflow-hidden flex flex-col font-sans relative">
                  <div className="bg-white p-4 border-b border-slate-200">
                    <div className="text-center font-bold text-sm text-slate-800">30日間自宅筋トレガイド</div>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto hide-scrollbar">
                    <div className="bg-blue-600 text-white rounded-xl p-5 mb-4 shadow-lg shadow-blue-600/20">
                      <div className="text-xs opacity-80 mb-1 font-bold">Week 1</div>
                      <div className="font-extrabold text-2xl">Day 1: 上半身</div>
                      <div className="mt-3 text-xs bg-white/20 inline-block px-3 py-1.5 rounded-full font-bold">休憩: 60秒</div>
                    </div>
                    
                    <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 mb-3 flex gap-3 items-center">
                      <div className="w-16 h-16 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center text-2xl">💪</div>
                      <div>
                        <div className="font-bold text-sm text-slate-800">膝つきプッシュアップ</div>
                        <div className="text-blue-600 font-bold text-xs my-1">10回 × 2セット</div>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 mb-3 flex gap-3 items-center">
                      <div className="w-16 h-16 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center text-2xl">🧘‍♂️</div>
                      <div>
                        <div className="font-bold text-sm text-slate-800">パイクプッシュアップ</div>
                        <div className="text-blue-600 font-bold text-xs my-1">8回 × 2セット</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 border-t border-slate-200 relative z-10">
                    <div className="w-full bg-blue-600 text-white text-center py-3.5 rounded-xl font-bold text-sm shadow-md">
                      完了して記録する
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 space-y-10">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <h4 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-3">
                  <span className="text-3xl">🔥</span> 成長が可視化される進捗バー
                </h4>
                <p className="text-slate-600 leading-relaxed">毎日トレーニングを記録するごとに、トップページの進捗バーが伸びていきます。ゲーム感覚で30日間をクリアしたくなる仕組みです。</p>
              </div>
              
              {/* Feature with checkPoint.png */}
              <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="text-xl font-bold text-emerald-800 mb-3 flex items-center gap-3">
                    <span className="text-3xl">🎮</span> 週末のチェックポイント
                  </h4>
                  <p className="text-emerald-700 leading-relaxed">各週の終わりには、キャラクターと共にあなたの成長を実感するための振り返りチェックポイントが出現。モチベーションを高く保ったまま次の週へ進めます。</p>
                </div>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <h4 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-3">
                  <span className="text-3xl">📱</span> どこでも見れるブラウザ版
                </h4>
                <p className="text-slate-600 leading-relaxed">会員登録やアプリのダウンロードは一切不要。購入後にお渡しする専用リンクをスマホのホーム画面に追加するだけで、すぐに筋トレが開始できます。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & CTA */}
      <section id="pricing" className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900 z-0"></div>
        
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-6 tracking-tight">今日から、新しい自分を始めよう</h2>
          <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
            ジムの月会費の何分の一かの価格で、<br className="hidden sm:block"/>一生使えるトレーニングの基礎と「続ける力」を手に入れませんか？
          </p>
          
          <div className="relative max-w-lg mx-auto mt-48">
            <div className="bg-white text-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative z-10 border-4 border-blue-500">
              
              {/* Victory Character sitting on top of the pricing card */}
              <div className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 w-40 h-40 z-20 animate-float drop-shadow-2xl pointer-events-none">
                <Image src="/character/victory.png" alt="Victory" fill className="object-contain" />
              </div>

              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg whitespace-nowrap z-30">
                買い切り・追加費用一切なし
              </div>
              
              <h3 className="text-2xl font-extrabold mb-2 mt-6">30日間自宅筋トレガイド</h3>
              <div className="flex justify-center items-end gap-2 mb-8 mt-4">
                <span className="text-6xl font-black text-slate-900 tracking-tighter">¥750</span>
                <span className="text-slate-500 font-bold mb-2">（税込）</span>
              </div>
              
              <ul className="text-left space-y-4 mb-10 bg-slate-50 p-6 rounded-2xl">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-xl">✓</span>
                  <span className="text-slate-700 font-bold">全30日分のスケジュール＆メニュー</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-xl">✓</span>
                  <span className="text-slate-700 font-bold">全種目のGIF動画＆フォーム解説</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-xl">✓</span>
                  <span className="text-slate-700 font-bold">モチベーション維持の進捗管理機能</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-xl">✓</span>
                  <span className="text-slate-700 font-bold">スマホブラウザで永続的にアクセス可能</span>
                </li>
              </ul>
              
              {/* Stripe Payment Button */}
              <a href="https://buy.stripe.com/bJe6oG6QC0SvfAR4CZ3wQ00" className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xl py-5 rounded-2xl transition-all shadow-lg hover:shadow-blue-600/30 transform hover:-translate-y-1 text-center">
                購入して今すぐ始める
              </a>
              <p className="text-xs text-slate-400 mt-5 leading-relaxed font-medium">
                ※ボタンを押すと、安全なStripe決済ページへ移動します。<br/>決済完了後、自動的にガイドのログイン画面へご案内します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 px-6 text-center text-sm font-medium">
        <div className="max-w-2xl mx-auto mb-8 text-xs text-slate-400 text-left bg-slate-900/50 p-4 rounded-lg border border-slate-800 space-y-4">
          <div>
            <p className="font-bold mb-1 text-slate-300">【返品・返金について】</p>
            <p className="leading-relaxed">デジタルコンテンツという商品の性質上、購入後のキャンセル・返品・返金には一切応じられません。あらかじめご了承ください。</p>
          </div>
          <div className="pt-4 border-t border-slate-800/50">
            <p className="font-bold mb-1 text-slate-300">【カスタマーサポート】</p>
            <p className="leading-relaxed">
              ご購入後のシステムトラブルやパスワードの紛失等でお困りの場合は、以下のメールアドレスまで「決済時のお名前」を添えてご連絡ください。<br/>
              ✉️ <a href="mailto:masaki.omae420@gmail.com" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">masaki.omae420@gmail.com</a>
            </p>
          </div>
        </div>
        <p>© {new Date().getFullYear()} 30-Day Home Workout Guide. All rights reserved.</p>
      </footer>
    </div>
  );
}
