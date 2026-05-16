'use client'

import { useState } from 'react'
import { login } from '@/app/actions/auth'
import Image from 'next/image'

export default function LoginPage() {
  const [error, setError] = useState('')

  async function handleSubmit(formData) {
    const result = await login(formData)
    if (result?.error) {
      setError(result.error)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 selection:bg-blue-200">
      <div className="w-full max-w-md">
        
        {/* Warning Message */}
        <div className="bg-red-50 border-l-4 border-red-500 p-4 sm:p-5 mb-8 rounded-r-xl shadow-sm animate-fade-in">
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-0.5">
              <span className="text-red-500 text-xl">⚠️</span>
            </div>
            <div className="ml-3">
              <h3 className="text-sm sm:text-base font-extrabold text-red-800 tracking-tight">
                【重要】購入者限定コンテンツです
              </h3>
              <div className="mt-2 text-xs sm:text-sm text-red-700 leading-relaxed font-medium">
                <p>
                  本ガイドのURLおよびパスワードの無断共有・第三者への開示、SNS等への転載は固く禁じられています。
                </p>
                <p className="mt-2 font-bold bg-red-100 p-2 rounded">
                  ※システムによりアクセスログおよびIPアドレスを監視しています。不正利用が発覚した場合、法的措置の対象となる可能性があります。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 relative">
          {/* Decorative Character (Optional, adds a slight friendly touch despite the strict warning) */}
          <div className="absolute top-4 right-4 opacity-10 pointer-events-none w-16 h-16">
            <Image src="/character/action.png" alt="" fill className="object-contain" />
          </div>

          <div className="bg-slate-900 p-8 text-center relative z-10">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              30日間自宅筋トレガイド
            </h1>
            <p className="text-slate-400 text-sm mt-2 font-medium">購入者専用ログイン</p>
          </div>
          
          <div className="p-8">
            <form action={handleSubmit}>
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="password">
                  パスワード
                </label>
                <input 
                  type="password" 
                  id="password" 
                  name="password" 
                  className="w-full px-4 py-3 sm:py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-lg font-medium shadow-sm bg-slate-50 focus:bg-white"
                  placeholder="パスワードを入力"
                  required
                />
                {error && (
                  <p className="mt-2 text-sm text-red-600 font-bold flex items-center gap-1">
                    <span>×</span> {error}
                  </p>
                )}
              </div>
              
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-lg"
              >
                認証してガイドを開く
              </button>
            </form>
          </div>
        </div>
        
        <p className="text-center text-xs text-slate-400 mt-6">
          © {new Date().getFullYear()} 30-Day Home Workout Guide.
        </p>
      </div>
    </div>
  )
}
