import Link from 'next/link'
import { useState } from 'react'
export default function Home() {
  const [lang, setLang] = useState('vi')
  const t = {
    vi: { title: 'Nền tảng Dịch vụ Cuộc sống Trung - Việt', subtitle: 'Khám phá ẩm thực, giải trí, và dịch vụ tốt nhất tại Việt Nam', switch: '中文' },
    zh: { title: '中越生活服务平台', subtitle: '发现越南最受欢迎的餐饮、娱乐和生活服务', switch: 'Tiếng Việt' }
  }[lang]
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white text-gray-800">
      <header className="p-6 flex justify-between items-center bg-white shadow">
        <h1 className="text-2xl font-bold text-teal-600">{t.title}</h1>
        <nav className="flex gap-6 text-sm">
          <Link href='/'>首页</Link>
          <Link href='/admin/login'>后台登录</Link>
        </nav>
        <button onClick={()=>setLang(lang==='vi'?'zh':'vi')} className="border px-3 py-1 rounded text-sm">{t.switch}</button>
      </header>
      <main className="max-w-5xl mx-auto p-6 text-center">
        <h2 className="text-3xl font-semibold mt-4 mb-2 text-gray-900">{t.subtitle}</h2>
        <p className="mt-6">模板演示（静态版）。请前往后台登录并通过 Supabase 管理商家与优惠。</p>
      </main>
    </div>
  )
}
