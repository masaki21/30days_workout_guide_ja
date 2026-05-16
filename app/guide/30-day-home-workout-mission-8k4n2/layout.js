import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function GuideProtectedLayout({ children }) {
  // クッキーを取得して認証状態をチェック
  const cookieStore = await cookies()
  const authCookie = cookieStore.get('workout_auth')

  // 認証クッキーが存在しない、または値が正しくない場合はログイン画面へリダイレクト
  if (authCookie?.value !== 'authenticated') {
    redirect('/guide/login')
  }

  // 認証済みの場合はそのまま子要素（ガイド画面）を表示
  return <>{children}</>
}
