import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

export async function POST(req: Request) {
  try {
    const { email, password, inviteCode } = await req.json()

    if (!email || !password || !inviteCode) {
      return NextResponse.json({ error: '邮箱、密码、邀请码都必填' }, { status: 400 })
    }

    const { data: invite, error: inviteError } = await supabaseAdmin
      .from('invite_codes')
      .select('*')
      .eq('code', inviteCode)
      .eq('used', false)
      .single()

    if (inviteError || !invite) {
      return NextResponse.json({ error: '邀请码无效或已被使用' }, { status: 400 })
    }

    const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    })

    if (createError || !created.user) {
      return NextResponse.json({ error: createError?.message || '创建用户失败' }, { status: 400 })
    }

    await supabaseAdmin
      .from('invite_codes')
      .update({ used: true, used_by: created.user.id })
      .eq('id', invite.id)

    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || '服务器错误' }, { status: 500 })
  }
}
