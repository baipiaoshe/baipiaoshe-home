# AI 白嫖社主页

baipiaoshe.xyz 主页的自托管版本。原站由 Nameslink AI 建站生成（1 个月有效期），
2026-12-28 迁移到 Cloudflare Workers，页面与原站相同，另增加微信联系方式。

- 微信：`aibaipiaoshe`（页脚、合作页「直接联系」、频道页均有展示）
- 静态页面在 `public/`（原站构建产物，图片已本地化到 `public/images/`，
  不再依赖 Nameslink 图床；已移除 Nameslink/阿里云追踪脚本）
- 合作页表单 `POST /api/inquiries` 由 `src/worker.js` 处理，写入 D1
  （原站表单走 Nameslink BaaS，过期即失效，故一并迁移）

## 部署（Cloudflare Workers）

已部署：Worker `baipiaoshe-home`，预览 https://baipiaoshe-home.evanwang2049.workers.dev
D1 `baipiaoshe-home`（APAC，id 已写入 cloudflare.config.ts / wrangler.toml），inquiries 表已建。

重新部署：

```bash
npm install
npx cf deploy
```

绑定自定义域名（baipiaoshe.xyz / www.baipiaoshe.xyz）：
在 Cloudflare Dashboard 的 Worker 设置里添加 Custom Domain，
或在 `wrangler.toml` 增加 `routes` 后重新部署。注意这会把域名解析从
Nameslink 切到本 Worker，切换前先确认 workers.dev 预览无误。

## 查看合作表单提交

```bash
npx wrangler d1 execute baipiaoshe-home --remote \
  --command "SELECT id, name, contact, cooperation_type, message, created_at FROM inquiries ORDER BY id DESC LIMIT 20"
```

## 本地预览

```bash
npm run dev
```
