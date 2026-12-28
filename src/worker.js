// AI 白嫖社主页 Worker
// - 静态资源由 Workers Static Assets 托管（public/，SPA fallback 见 wrangler.toml）
// - POST /api/inquiries 接收合作页表单，写入 D1（binding: DB）

const LIMITS = { name: 80, contact: 200, message: 2000, cooperation_type: 40, source_page: 80 };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

async function handleInquiry(request, env) {
  if (!env.DB) return json({ error: "表单服务未配置" }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "请求格式不正确" }, 400);
  }

  const fields = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof body[key] === "string" ? body[key].trim() : "";
    if (value.length > max) return json({ error: `${key} 过长` }, 400);
    fields[key] = value;
  }
  if (!fields.name || fields.contact.length < 2 || fields.message.length < 10) {
    return json({ error: "请填写称呼、联系方式和至少 10 个字的需求描述" }, 400);
  }

  await env.DB.prepare(
    `INSERT INTO inquiries (name, contact, cooperation_type, message, source_page)
     VALUES (?, ?, ?, ?, ?)`
  )
    .bind(
      fields.name,
      fields.contact,
      fields.cooperation_type || null,
      fields.message,
      fields.source_page || "/contact"
    )
    .run();

  return json({ ok: true }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/inquiries") {
      if (request.method !== "POST") return json({ error: "Method Not Allowed" }, 405);
      try {
        return await handleInquiry(request, env);
      } catch (err) {
        console.error("inquiry insert failed", err);
        return json({ error: "提交失败，请稍后重试" }, 500);
      }
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "Not Found" }, 404);
    // 其余路径交给静态资源（SPA 路由 fallback 由 assets 配置处理）
    return env.ASSETS.fetch(request);
  },
};
