import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useRouter } from 'next/router'

export default function Login() {
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState('')
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); return; }
    router.push('/admin/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">后台登录（仅示例）</h2>
        {error && <p className="text-red-600">{error}</p>}
        <form onSubmit={handleLogin} className="space-y-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="邮箱" className="w-full p-2 border rounded" />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="密码" className="w-full p-2 border rounded" />
          <button className="w-full bg-teal-600 text-white p-2 rounded">登录</button>
        </form>
        <p className="text-xs text-gray-500 mt-3">注：请在 Supabase 控制面板为该邮箱设置密码或进行测试。</p>
      </div>
    </div>
  )
}
