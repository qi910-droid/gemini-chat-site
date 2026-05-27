import './globals.css'

export const metadata = {
  title: 'Gemini 邀请码聊天站',
  description: '需要邀请码注册的 Gemini 聊天网站'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
