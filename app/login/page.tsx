'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function login() {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    router.push('/chat')
  }

  return (
    <main className="container">
      <div className="card">
        <h1>登录</h1>
        <input placeholder="邮箱" value={email} onChange={e => setEmail(e.target.value)} />
        <br /><br />
        <input placeholder="密码" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <br /><br />
        <button onClick={login} disabled={loading}>{loading ? '登录中...' : '登录'}</button>
        {error && <div className="error">{error}</div>}
      </div>
    </main>
  )
}
