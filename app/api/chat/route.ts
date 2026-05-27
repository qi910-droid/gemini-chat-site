import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

const DAILY_LIMIT = 20

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization') || ''
    const token = authHeader.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json({ error: '请先登录' }, { status: 401 })
    }

    const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token)
    if (userError || !userData.user) {
      return NextResponse.json({ error: '登录状态无效，请重新登录' }, { status: 401 })
    }

    const userId = userData.user.id
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json({ error: '消息不能为空' }, { status: 400 })
    }

    const today = new Date().toISOString().slice(0, 10)

    const { data: usage } = await supabaseAdmin
      .from('usage_limits')
      .select('*')
      .eq('user_id', userId)
      .eq('date', today)
      .maybeSingle()

    if (usage && usage.used_count >= DAILY_LIMIT) {
      return NextResponse.json({ error: `今天次数已用完，每天最多 ${DAILY_LIMIT} 次` }, { status: 429 })
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    const result = await model.generateContent(message)
    const reply = result.response.text()

    await supabaseAdmin.from('chat_logs').insert({
      user_id: userId,
      message,
      response: reply
    })

    if (usage) {
      await supabaseAdmin
        .from('usage_limits')
        .update({ used_count: usage.used_count + 1 })
        .eq('id', usage.id)
    } else {
      await supabaseAdmin.from('usage_limits').insert({
        user_id: userId,
        used_count: 1,
        date: today
      })
    }

    return NextResponse.json({ reply })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || '服务器错误' }, { status: 500 })
  }
}
