'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

type Msg = { role: 'user' | 'ai', text: string }

export default function ChatPage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Msg[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else setUserId(data.user.id)
    })
  }, [router])

  async function logout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  async function send() {
    if (!input.trim()) return
    setLoading(true)
    setError('')
    const question = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: question }])

    const { data: sessionData } = await supabase.auth.getSession()
    const token = sessionData.session?.access_token

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ message: question })
    })

    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error || '发送失败')
      return
    }

    setMessages(prev => [...prev, { role: 'ai', text: data.reply }])
  }

  return (
    <main className="container">
      <div className="nav">
        <h2>Gemini 聊天</h2>
        <button style={{width:120}} onClick={logout}>退出</button>
      </div>

      <div className="card">
        <p>当前用户：{userId || '加载中...'}</p>

        <div>
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'ai'}`}>
              <b>{m.role === 'user' ? '你' : 'AI'}：</b>
              <br />
              {m.text}
            </div>
          ))}
        </div>

        <textarea
          rows={4}
          placeholder="输入你的问题..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <br /><br />
        <button onClick={send} disabled={loading}>{loading ? 'AI 回复中...' : '发送'}</button>
        {error && <div className="error">{error}</div>}
      </div>
    </main>
  )
}
