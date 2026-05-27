# Gemini 邀请码聊天站

这是一个最小可用版网站：

- 邀请码注册
- 邮箱密码登录
- 登录后聊天
- 后端调用 Gemini API
- 每个用户每天最多 20 次
- 保存聊天记录

## 需要配置的环境变量

在 Vercel 里添加：

```env
NEXT_PUBLIC_SUPABASE_URL=https://你的项目.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 anon public key
SUPABASE_SERVICE_ROLE_KEY=你的 service_role key
GEMINI_API_KEY=你的 Gemini API Key
```

注意：不要把 `SUPABASE_SERVICE_ROLE_KEY` 和 `GEMINI_API_KEY` 发给别人。
