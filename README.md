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

自动发布已接好（2026-12-28）：Cloudflare Workers Builds 连接本 repo，
push 到 main 自动构建部署（构建 `npm ci --ignore-scripts`、部署 `npx cf deploy`，
非生产分支预览关闭）。手动部署：`npm install && npx cf deploy`。
合作表单已实测：POST /api/inquiries 写入 D1 成功，测试数据已删除。

自定义域名已绑定（2026-12-28）：baipiaoshe.xyz 与 www.baipiaoshe.xyz 均指向本 Worker
（原 Nameslink/阿里云 CDN 的 CNAME 已删除：apex -> baipiaoshe.xyz.w.kunlungem.com、
www -> www.baipiaoshe.xyz.w.cdngslb.com，如需回滚恢复这两条 CNAME 即可）。
企业邮箱 MX/TXT 记录未动。

## 查看合作表单提交

```bash
npx wrangler d1 execute baipiaoshe-home --remote \
  --command "SELECT id, name, contact, cooperation_type, message, created_at FROM inquiries ORDER BY id DESC LIMIT 20"
```

## 本地预览

```bash
npm run dev
```

<!-- ci-test 2026-12-28 authorized -->
