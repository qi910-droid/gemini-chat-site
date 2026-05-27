import Link from 'next/link'

export default function Home() {
  return (
    <main className="container">
      <div className="card">
        <h1>Gemini 邀请码聊天站</h1>
        <p>注册需要邀请码，登录后即可使用聊天功能。</p>
        <div className="row">
          <Link href="/signup" style={{width:'100%'}}><button>注册</button></Link>
          <Link href="/login" style={{width:'100%'}}><button>登录</button></Link>
        </div>
      </div>
    </main>
  )
}
