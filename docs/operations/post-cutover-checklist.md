# 官网迁移后检查清单

> 一次性运维清单。它不是当前产品功能文档；保留到旧 VPS 验证服务完全退役后再归档。

- [ ] Verify `https://tokenswitch.org/en/`, `/zh/`, `/ja/` and all subpages
- [ ] Verify `/sitemap.xml`, `/robots.txt`, OG image
- [ ] Verify live stats strip after router CORS deploy (japan + singapore)
- [ ] Confirm old VPS verification service has zero traffic for ≥ 1 week
- [ ] Stop old VPS Rust process + systemd
- [ ] Revoke Resend API key used only for legacy verification
- [ ] Optional: clear `verification_service_base_url` in router config
