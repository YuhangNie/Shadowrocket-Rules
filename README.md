# Shadowrocket 配置文件

一份适合中国大陆 iPhone 常驻开启的 Shadowrocket 规则配置，重点兼顾国内 App、海外网站、AI 服务、广告过滤和省电。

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
| 🛑 广告拦截 | 手动选择 | `REJECT` | 命中广告规则后拒绝请求；如果手动切成 `DIRECT`，广告规则会放行 |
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
| 🌍 海外网站 | 手动选择 | 🚀 节点选择 | 通用海外站点分流 |
| 🐟 漏网之鱼 | 手动选择 | 🚀 节点选择 | 未命中任何规则时的兜底策略 |

## 分流规则

规则从上到下匹配，命中后停止。本地与 LAN 规则、TCP 5223 的 APNs 规则以及少量未收录于国内规则集的直连站点（豆包、DeepSeek、`xet.tech`）在广告规则之前；其余广告规则先于业务分类。非 Google AI 走 `🤖 AI 服务`；Gemini、AI Studio、NotebookLM 等 Google AI 域名直接复用上游 `Google.list` + 补充规则，走 `🔍 谷歌服务`。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🏠 本地域名 / 反向 DNS | DIRECT |
| 2 | 🏠 局域网规则集 | DIRECT |
| 3 |  Apple推送（TCP 5223） | DIRECT |
| 4 | 🔒 显式直连例外（豆包、DeepSeek、`xet.tech`） | DIRECT |
| 5 | 🛑 广告拦截（`AdvertisingLite` + Google 中国区广告/统计补漏） | REJECT |
| 6 | 🔒 微信 HTTP DNS IP（`119.29.29.98/31`） | DIRECT |
| 7 |  Apple推送域名（`push.apple.com`） | DIRECT |
| 8 |  Apple服务 | DIRECT |
| 9 | 🤖 AI 服务（ChatGPT、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity 等） | 节点选择 |
| 10 | 📹 油管视频 | 节点选择 |
| 11 | 🔒 Google 中国区可直连资源（`gstatic.cn`、`googleapis.cn`、`recaptcha-cn.net` 等） | DIRECT |
| 12 | 🔍 谷歌服务（上游 `Google.list` + `antigravity-unleash.goog`） | 节点选择 |
| 13 | 📲 电报消息 | 节点选择 |
| 14 | 🐱 代码托管（GitHub、GitLab、Atlassian） | 节点选择 |
| 15 | 🔒 中国大陆 `.cn`、世纪互联（`21v*`）与 `cn.bing.com` | DIRECT |
| 16 | Ⓜ️ 微软服务 | 节点选择 |
| 17 | 🔒 国内服务（`China`） | DIRECT |
| 18 | 🌍 海外网站（`Global`） | 节点选择 |
| 19 | GEOIP CN | DIRECT |
| 20 | 🐟 漏网之鱼（兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 主要规则集（含 `AdvertisingLite`、`Apple`、`YouTube`、`Google`、`Telegram`、`GitHub`、`GitLab`、`Atlassian`、`Microsoft`、`China`、`Global`、`Lan`）
- 本仓库自维护 `AI.list` — 非 Google AI 服务精简规则（已剔除通用第三方 SaaS 域名和死规则）

## 其他特性

- 常驻连接：Shadowrocket → 设置 → 按需求连接 → 开启“始终开启”，并关闭“睡眠时断开”，让 iOS 在断开或重启后自动恢复 VPN 隧道
- DNS：开启 `dns-direct-system = true`，让直连域名直接走系统 DNS（复用 iOS 缓存、更省电、国内 CDN 调度更准确）；需要本地解析判断 `GEOIP` 等场景走 DNSPod + AliDNS 两个 DoH 上游，`fallback-dns-server = system` 兜底
- Domain Set：补齐 `AdvertisingLite`、Apple、China、Global 拆分出的完整域名集；使用 `China` 而不是体量更大的 `ChinaMax` 域名集，并保留 `GEOIP CN` 兜底
- 直连例外：未被 `China_Domain` 收录的 `doubao.com`、`deepseek.com`、`deepseeksvc.com`、`xet.tech` 显式走 `🔒 国内服务`，免去一次 GEOIP 解析
- 中国微软直连：在 `Microsoft.list` 之前先将 `.cn`、`cn.bing.com` 与世纪互联 `21v*` 域名导流到 `🔒 国内服务`，避免国内必应和 Azure 中国绕道海外代理
- `skip-proxy` 中的地址交由 TUN 接口处理，不等于强制直连；若已启用 TUN 模式，该列表可能被忽略，Apple 域名仍由规则组决定策略
- DNS / 局域网兼容：反向 DNS、`.local`、mDNS 查询通过 `[Host]` 交给系统处理，并为公共 Wi-Fi 认证探测（`captive.apple.com`、`msftconnecttest.com`、`msftncsi.com`）、NTP 校时（`time.apple.com`、`*.ntp.org`）及微信相关域名返回真实 IP
- DNS 劫持：拦截常见公共 DNS（包括 `8.8.8.8`、`1.1.1.1`、`223.5.5.5`、`119.29.29.29`）的 53 端口查询，防止硬编码明文 DNS 绕过规则
- QUIC 屏蔽：对代理连接屏蔽 UDP/443，减少部分网络环境下的海外连接问题
- 广告过滤：使用 `AdvertisingLite` 并补齐其未收录的 Google 中国区广告/统计域名，相较完整版规则覆盖更保守、误杀风险较低
- Google 分流：直接引用上游 `blackmatrix7` 的 `Google.list`（自动跟随上游更新），仅内联补充 1 条上游未覆盖的 `antigravity-unleash.goog`，并将可直连的中国区静态资源域名（`gstatic.cn`、`googleapis.cn`、`recaptcha-cn.net` 等）前置直连
- Apple 分流：Apple 服务默认直连；APNs 域名和 TCP 5223 流量归入独立 ` Apple推送` 组，默认 DIRECT
- 默认不启用 MITM / URL Rewrite，减少证书、兼容性和耗电负担

## 广告拦截说明

- 主配置加载 `AdvertisingLite.list` 和 `AdvertisingLite_Domain.list`，并额外补充拦截 12 条 `AdvertisingLite` 未收录的 Google 中国区广告/统计域名（如 `doubleclick-cn.net`、`admob-cn.com`、`2mdn-cn.net`、`google-analytics-cn.com` 等）；默认不启用 MITM / URL Rewrite，避免额外的 TLS 解密开销。
- 广告规则先于 Apple、AI、Google、国内和海外业务分类；仅本地域名、LAN、APNs TCP 5223 及少量无广告重叠的显式直连例外在广告规则之前。
- 很多 App 广告不是独立广告域名，而是混在主业务接口里返回。例如 `X` 信息流广告通常在 GraphQL 时间线响应里，`YouTube` 贴片广告经常走 `youtubei.googleapis.com`、`googlevideo.com` 或主站接口。单纯按域名 `REJECT` 会误伤主业务，所以主配置默认不硬拦。
- HTTPS 场景下，如果没有启用 MITM，规则通常只能稳定识别域名或 SNI，不能可靠读取 URL 路径和响应 JSON。需要靠 URL 路径、请求参数或响应体判断的广告，必须用可选模块、Rewrite 或脚本处理。
- 如果 App 使用自带 DoH、硬编码 IP、同域名 CDN、预加载缓存，或者广告素材已经在开启代理前缓存到本地，域名分流也可能看不到这次广告请求。
- 仓库额外提供了可选模块 [modules/YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule)，仅针对 `youtube.com`、`youtubei.googleapis.com` 等接口层广告路径进行精确拦截，**故意不对 `*.googlevideo.com` 视频流启用 MITM**，避免全量视频流量解密带来的高发热、高耗电和 OOM 风险（也因此不保证拦截所有服务端拼接贴片广告）。
- 仓库额外提供了可选模块 [modules/XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule)，会对 `X/Twitter` GraphQL 时间线响应做 JSON 裁剪，仅基于时间线结构字段和非空 `promoted*` 元数据移除广告条目，跳过用户资料与推文正文子树避免误删正常推文，且无广告时不重写响应体。

## 广告排查建议

- 确认 `🛑 广告拦截` 策略组仍然选中 `REJECT`，不要被手动切到 `DIRECT`。
- 确认 `AdvertisingLite` 远程规则已经成功下载和刷新；如果 GitHub Raw 访问失败、规则缓存过旧或导入配置后还没完成规则更新，广告组存在但不会命中对应域名。
- 在 Shadowrocket 的最近请求或连接日志里点开广告请求，先看实际命中的策略组。如果命中 `🔍 谷歌服务`、`📹 油管视频`、`🌍 海外网站` 或 `🐟 漏网之鱼`，说明它没有被 `AdvertisingLite` 收录。
- 如果广告域名明确可疑，可以把它补到广告规则区块，并放在业务规则之前；不要直接拦整个 `googlevideo.com`、`youtubei.googleapis.com`、`x.com` 这类主业务域名。
- 如果广告来自 `X` 或 `YouTube` 官方 App，优先考虑导入仓库里的可选模块，并在 Shadowrocket 中安装和信任 CA 证书。
- 更新配置后建议刷新远程规则、重启 Shadowrocket 连接，并清理相关 App 缓存再观察，否则旧规则缓存和 App 预加载素材会干扰判断。

## 注意事项

- 地区分组通过大小写不敏感正则自动匹配，支持 `HK01`/`HK_01`/`US01`/`GB01` 等常见命名，并排除节点名任意位置出现的流量/到期/公告/官网等提示信息
- `🚀 节点选择` 直接支持 `PROXY`（跟随 Home 页当前节点）；切到某地区组时，在该组被使用时按 4 小时周期测速并选择最低延迟节点
- `🤖 AI 服务` 默认跟随 `🚀 节点选择`，支持美国/台湾/新加坡/日本/英国/澳大利亚/其他地区切换（不包含香港节点）
- `AI.list` 仅保留核心 AI 服务域名，已移除会被广告规则截胡的 `sentry.io`、过宽的第三方通用 SaaS（`livekit.cloud` 收窄为 ChatGPT 专用子域；移除 `statsig`/`intercom`/`client-api.arkoselabs.com`）以及易过时的硬编码单机 IP
- 如果你的运营商或机场对 IPv6 支持较差，可把 `ipv6 = true` 改回 `false`
- 如需自定义 `google.cn` 跳转或 HTTPS 解密，再单独添加 Rewrite / MITM 即可
- 如果你启用可选 `YouTube` 或 `X` 模块，需要在 Shadowrocket 中安装并信任 CA 证书，否则 MITM 规则不会生效

## 省电取舍

- DNS：`dns-direct-system = true` 让直连域名直接走系统 DNS，避免高频国内 App 和后台心跳反复发起双路 DoH TLS 查询以降低待机功耗；仅需本地解析做 `GEOIP` 判定等场景使用 `dns-server` 的两个 DoH 上游，`fallback-dns-server = system` 兜底。若所在网络存在严重的运营商明文 DNS 劫持，可按需改为 `dns-direct-system = false`。
- 地区测速组在流量命中该组后按 4 小时周期重测；选择首页 `PROXY` 不会触发这些地区 `url-test` 组。
- iOS 未公开一个适用于所有设备/系统版本的 NetworkExtension 固定 Jetsam 内存上限；保留 Domain Set 会占用一定内存，如遇内存压力优先可移除 `AdvertisingLite_Domain.list`。
- `Global_Domain.list` 的默认动作虽然与当前 `FINAL` 都指向节点选择，但它允许用户单独把“海外网站”切到 `DIRECT`/`REJECT`，并分类海外规则命中，故保留。
- `ChinaMax_Domain.list` 含约 11 万条域名；当前使用上游 `China_Domain.list`（约 3,700 条）并保留 `GEOIP CN`，同时减少约 12,500 条 `ChinaMax.list` IP 规则。若日志显示有未收录国内站点误走代理，补精确直连规则即可。
- `China_Domain.list` 与 `AdvertisingLite_Domain.list` 存在相同及父子域名重叠，因此完整国内规则集必须留在广告规则之后；少量前置直连例外均已核对不与广告规则冲突。
- ApplePush 按 APNs 域名和 TCP 5223 端口分流；上游 `Apple.list` 本身包含 `IP-CIDR,17.0.0.0/8,no-resolve`，在 ` Apple服务` 默认 `DIRECT` 时该网段纯 IP 连接仍默认直连，但用户可通过切换 ` Apple服务` 组来统一控制，而不是硬编码锁死直连。
- 关闭 Shadowrocket 的后台刷新可减少配置和订阅后台更新，但不等于关闭已启用的 VPN 隧道。待机功耗仍取决于节点协议、服务端心跳和应用自身的后台网络请求。

## License

MIT
