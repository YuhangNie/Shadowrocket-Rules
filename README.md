# Shadowrocket 配置文件

一份适合中国大陆 iPhone 省电常驻的 Shadowrocket 规则配置，重点兼顾国内 App、海外网站、AI 服务、低内存与低功耗。

## 快速开始

1. 复制配置文件的 Raw 链接
https://raw.githubusercontent.com/YuhangNie/Shadowrocket-Rules/main/Shadowrocket.conf
2. 打开 Shadowrocket → 配置 → 右上角 `+` → 粘贴链接 → 下载
3. 点击已下载的配置，设为使用中（✔️）
4. 首页添加你自己的节点或订阅
5. 连通性测试，选择可用节点连接

或者扫描二维码

<img width="200" height="200" alt="Shadowrocket 配置二维码" src="./assets/shadowrocket-config-qr.png" />


## 策略组说明

| 策略组 | 类型 | 默认策略 | 说明 |
|--------|------|----------|------|
| 🚀 节点选择 | 手动选择 | `PROXY` | Home 页主策略，可跟随当前节点，也可切到各地区自动测速组或直连 |
| 🇭🇰 香港节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配香港节点（大小写不敏感，兼容 `HK01`/`HK_01` 并排除任意位置的流量/公告信息节点）；该组被使用时每 4 小时测速 |
| 🇹🇼 台湾节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配台湾节点；该组被使用时每 4 小时测速 |
| 🇯🇵 日本节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配日本节点；该组被使用时每 4 小时测速 |
| 🇸🇬 新加坡节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配新加坡节点；该组被使用时每 4 小时测速 |
| 🇬🇧 英国节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配英国节点（含 `UK`/`GB`/`GBR`，并避开 `100GB` 类流量数字）；该组被使用时每 4 小时测速 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配澳大利亚节点；该组被使用时每 4 小时测速 |
| 🇺🇸 美国节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配美国节点；该组被使用时每 4 小时测速 |
| 🌐 其他节点 | 自动测速 | 最低延迟节点 | 匹配不属于以上地区且非信息提示的节点；该组被使用时每 4 小时测速 |
| 🤖 AI 服务 | 手动选择 | 🚀 节点选择 | ChatGPT、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity、Poe、Mistral、Cohere、Meta AI、Midjourney 等非 Google AI 服务，可切美国/台湾/新加坡/日本等非香港节点 |
| 📹 油管视频 | 手动选择 | 🚀 节点选择 | YouTube 主业务分流（支持全部地区组），不等于 YouTube 去广告 |
| 🔍 谷歌服务 | 手动选择 | 🚀 节点选择 | Google 搜索、Play、Gemini、AI Studio、NotebookLM、Antigravity 等 Google 域名（支持全部地区组） |
| Ⓜ️ 微软服务 | 手动选择 | 🚀 节点选择 | Microsoft 海外服务（国内 `.cn`、世纪互联 `21v*` 与 `cn.bing.com` 已前置直连） |
|  Apple服务 | 手动选择 | `DIRECT` | App Store、iCloud、系统服务等默认直连 |
|  Apple推送 | 手动选择 | `DIRECT` | APNs 推送域名和 TCP 5223 单独分组，必要时可手动切到节点 |
| 📲 电报消息 | 手动选择 | 🚀 节点选择 | Telegram 分流（支持单独切换新加坡/香港等地区组） |
| 🐱 代码托管 | 手动选择 | 🚀 节点选择 | GitHub、GitLab、Atlassian（支持全部地区组） |
| 🏠 私有网络 | 手动选择 | `DIRECT` | 局域网和私有地址直连 |
| 🔒 国内服务 | 手动选择 | `DIRECT` | 国内站点、国内 AI 与 `GEOIP CN` 默认直连 |
| 🌍 海外网站 | 手动选择 | 🚀 节点选择 | 高频海外主站直通列表（X、Linux.do、Reddit、Discord、Wikipedia、Instagram 等） |
| 🐟 漏网之鱼 | 手动选择 | 🚀 节点选择 | 未命中任何规则时的兜底策略 |

## 分流规则

规则从上到下匹配，命中后停止。主配置主打轻量化与低功耗：移除了 3.8 万条 `AdvertisingLite`（避免不开 MITM 收益低却引发 App 后台 REJECT 重试耗电）以及 3.5 万条 `Global_Domain`（改用精简高频海外直通列表 + `GEOIP CN` / `FINAL` 兜底），总规则量仅约 7,200 条（约 140 KB）。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🏠 本地域名 / 反向 DNS | DIRECT |
| 2 | 🏠 局域网规则集 | DIRECT |
| 3 |  Apple推送（TCP 5223） | DIRECT |
| 4 | 🔒 显式直连例外（豆包、DeepSeek、`xet.tech`、OKX、微信 HTTP DNS IP） | DIRECT |
| 5 |  Apple推送域名（`push.apple.com`） | DIRECT |
| 6 |  Apple服务 | DIRECT |
| 7 | 🤖 AI 服务（ChatGPT、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity 等） | 节点选择 |
| 8 | 📹 油管视频 | 节点选择 |
| 9 | 🔒 Google 中国区可直连资源（`gstatic.cn`、`googleapis.cn`、`recaptcha-cn.net` 等） | DIRECT |
| 10 | 🔍 谷歌服务（上游 `Google.list` + `antigravity-unleash.goog`） | 节点选择 |
| 11 | 📲 电报消息 | 节点选择 |
| 12 | 🐱 代码托管（GitHub、GitLab、Atlassian） | 节点选择 |
| 13 | 🔒 中国大陆 `.cn`、世纪互联（`21v*`）与 `cn.bing.com` | DIRECT |
| 14 | Ⓜ️ 微软服务 | 节点选择 |
| 15 | 🔒 国内服务（`China`） | DIRECT |
| 16 | 🌍 高频海外网站直通列表（X、Linux.do、Reddit、Discord 等） | 节点选择 |
| 17 | GEOIP CN | DIRECT |
| 18 | 🐟 漏网之鱼（兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 主要规则集（含 `Apple`、`YouTube`、`Google`、`Telegram`、`GitHub`、`GitLab`、`Atlassian`、`Microsoft`、`China`、`Lan`）
- 本仓库自维护 `AI.list` — 非 Google AI 服务精简规则（已剔除通用第三方 SaaS 域名和死规则）

## 其他特性

- 常驻连接：默认通过首页总开关保持常驻，并关闭“睡眠时断开”；若在 Wi-Fi / 5G 切换时偶发隧道假死，建议在 Shadowrocket → 设置 → 按需求连接中关闭 `Always On`，并在订阅设置里将 `TCP Fast Open` 设为 `Off`
- IPv6：默认 `ipv6 = false`，减少中国移动等 5G 双栈网络下的 AAAA 双倍查询、冗余发包与切换基站时的代理断流；若有纯 IPv6 节点或自建 IPv6 服务需求，再改回 `true`
- 极简轻量规则：总规则数仅约 7,200 条（原始体积约 140 KB，线性关键词规则仅 30 条），大幅降低 iOS NetworkExtension 内存占用与 Jetsam 重启风险
- DNS：开启 `dns-direct-system = true`，让直连域名直接走系统 DNS（复用 iOS 缓存、更省电、国内 CDN 调度更准确）；需要本地解析判断 `GEOIP` 等场景走 DNSPod + AliDNS 两个 DoH 上游，`fallback-dns-server = system` 兜底
- 国内分流：使用 `China`（约 3,700 条）而不是体量更大的 `ChinaMax`（11 万+），并保留 `GEOIP CN` 兜底；未被 `China_Domain` 收录的 `doubao.com`、`deepseek.com`、`deepseeksvc.com`、`xet.tech` 以及 OKX 域名显式直连
- 高频海外直通：用 30 余条高频海外域名（X、Linux.do、Reddit、Discord、Wikipedia、Instagram 等）替代 3.5 万条 `Global_Domain`，既免去高频站点的本地 DNS/GEOIP 查询，又将规则体量削减近半
- 中国微软直连：在 `Microsoft.list` 之前先将 `.cn`、`cn.bing.com` 与世纪互联 `21v*` 域名导流到 `🔒 国内服务`，避免国内必应和 Azure 中国绕道海外代理
- DNS / 局域网兼容：反向 DNS、`.local`、mDNS 查询通过 `[Host]` 交给系统处理，并为公共 Wi-Fi 认证探测（`captive.apple.com`、`msftconnecttest.com`、`msftncsi.com`）、NTP 校时（`time.apple.com`、`*.ntp.org`）及微信相关域名返回真实 IP
- DNS 劫持：拦截常见公共 DNS（包括 `8.8.8.8`、`1.1.1.1`、`223.5.5.5`、`119.29.29.29`）的 53 端口查询，防止硬编码明文 DNS 绕过规则
- QUIC 屏蔽：对代理连接屏蔽 UDP/443，减少部分网络环境下的海外连接问题
- Google 分流：直接引用上游 `blackmatrix7` 的 `Google.list`（自动跟随上游更新），仅内联补充 1 条上游未覆盖的 `antigravity-unleash.goog`，并将可直连的中国区静态资源域名（`gstatic.cn`、`googleapis.cn`、`recaptcha-cn.net` 等）前置直连
- Apple 分流：Apple 服务默认直连；APNs 域名和 TCP 5223 流量归入独立 ` Apple推送` 组，默认 DIRECT
- 默认不启用广告规则、MITM 与 URL Rewrite，最大限度减少后台重试、证书兼容性和耗电负担

## 可选模块

主配置默认不包含域名广告过滤和 MITM，避免在不开 HTTPS 解密时既拦不住主流 App 信息流广告，又引入 3.8 万条规则内存占用和 App 后台 `REJECT` 重试耗电。如有定向需求，可按需导入仓库内的可选模块：

- [modules/WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule)：将 `wold` / `WestData` 订阅节点域名映射到国内高速专线入口（不含 MITM，无需安装证书）。
  - Raw 链接：`https://raw.githubusercontent.com/YuhangNie/Shadowrocket-Rules/main/modules/WoldRelayHost.Optional.sgmodule`
  - 扫描二维码一键导入模块：

  <img width="200" height="200" alt="Wold 国内专线 Host 模块二维码" src="./assets/wold-relay-host-qr.png" />

- [modules/YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule)：仅针对 `youtube.com`、`youtubei.googleapis.com` 等接口层广告路径精确拦截，**故意不对 `*.googlevideo.com` 视频流启用 MITM**，避免全量视频流量解密导致的高发热、高耗电与 OOM。
- [modules/XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule)：对 `X/Twitter` GraphQL 时间线响应做 JSON 裁剪，仅基于时间线结构字段和非空 `promoted*` 元数据移除广告条目，跳过用户资料与推文正文子树避免误删正常推文，且无广告时不重写响应体。

> 启用可选去广告模块（YouTube / X）需要在 Shadowrocket 中安装并信任 CA 证书；HTTPS 解密会增加耗电，如遇续航或 App 兼容性问题建议关闭模块。`WoldRelayHost` 模块仅包含 `[Host]` 映射，无需 MITM 与证书。

## 注意事项

- 地区分组通过大小写不敏感正则自动匹配，支持 `HK01`/`HK_01`/`US01`/`GB01` 等常见命名，并排除节点名任意位置出现的流量/到期/公告/官网等提示信息
- `🚀 节点选择` 直接支持 `PROXY`（跟随 Home 页当前节点）；切到某地区组时，在该组被使用时按 4 小时周期测速并选择最低延迟节点
- `🤖 AI 服务` 默认跟随 `🚀 节点选择`，支持美国/台湾/新加坡/日本/英国/澳大利亚/其他地区切换（不包含香港节点）
- 默认已关闭 IPv6（`ipv6 = false`）以提升 5G 蜂窝稳定性并降低功耗；如确有纯 IPv6 访问或 IPv6 节点需求，可改回 `ipv6 = true`

## 省电取舍

- 规则体量：移除 `AdvertisingLite`（3.8 万条）与 `Global_Domain`（3.5 万条）后，总规则数由 80,596 条降至约 7,200 条（降幅约 91%），线性 `DOMAIN-KEYWORD` 由 253 条降至 30 条，极大降低 iOS NetworkExtension 内存占用，避免 Jetsam OOM 静默重启循环与 App 后台 `REJECT` 重试风暴。
- DNS：`dns-direct-system = true` 让直连域名直接走系统 DNS，避免高频国内 App 和后台心跳反复发起双路 DoH TLS 查询以降低待机功耗；仅需本地解析做 `GEOIP` 判定等场景使用 `dns-server` 的两个 DoH 上游，`fallback-dns-server = system` 兜底。
- 地区测速组在流量命中该组后按 4 小时周期重测；选择首页 `PROXY` 不会触发这些地区 `url-test` 组。
- ApplePush 按 APNs 域名和 TCP 5223 端口分流；上游 `Apple.list` 本身包含 `IP-CIDR,17.0.0.0/8,no-resolve`，在 ` Apple服务` 默认 `DIRECT` 时该网段纯 IP 连接仍默认直连，且用户可通过切换 ` Apple服务` 组来统一控制。
- 关闭 iOS 设置 → 通用 → 后台 App 刷新中的 Shadowrocket 本体开关，并优先选择 `Shadowsocks / Trojan / VLESS-TCP` 等低开销协议节点（相比 `Hysteria2 / TUIC` 等高频 UDP 协议在 5G 下更省电）。

## License

MIT
