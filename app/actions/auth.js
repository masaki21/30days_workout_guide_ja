'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(formData) {
  const password = formData.get('password')
  // 環境変数からパスワードを取得（未設定の場合は muscle123）
  const validPassword = process.env.GUIDE_PASSWORD || 'muscle123'

  if (password === validPassword) {
    // 30日間有効なセキュアクッキーを発行
    const cookieStore = await cookies()
    cookieStore.set('workout_auth', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    })
    
    // 認証成功後、スタートページへリダイレクト
    redirect('/guide/30-day-home-workout-mission-8k4n2/start')
  } else {
    // 認証失敗
    return { error: 'パスワードが間違っています' }
  }
}
