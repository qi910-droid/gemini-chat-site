'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function signup() {
    setLoading(true)
    setError('')
    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, inviteCode })
    })
    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error || '注册失败')
      return
    }

    alert('注册成功，请登录')
    router.push('/login')
  }

  return (
    <main className="container">
      <div className="card">
        <h1>邀请码注册</h1>
        <p>只有输入正确的邀请码才能注册。</p>
        <input placeholder="邮箱" value={email} onChange={e => setEmail(e.target.value)} />
        <br /><br />
        <input placeholder="密码，至少 6 位" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <br /><br />
        <input placeholder="邀请码，例如 VIP2026" value={inviteCode} onChange={e => setInviteCode(e.target.value)} />
        <br /><br />
        <button onClick={signup} disabled={loading}>{loading ? '注册中...' : '注册'}</button>
        {error && <div className="error">{error}</div>}
      </div>
    </main>
  )
}
