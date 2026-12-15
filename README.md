# Shadowrocket 配置文件

一份面向中国大陆 iPhone 省电常驻的 Shadowrocket 规则配置，重点兼顾国内 App、海外网站、AI 服务、低内存、低功耗与 5G 蜂窝稳定性。

## 快速开始

1. 复制配置文件的 Raw 链接
   `https://raw.githubusercontent.com/YuhangNie/Shadowrocket-Rules/main/Shadowrocket.conf`
2. 打开 Shadowrocket → **配置（Config）** → 右上角 `+` → 粘贴链接 → 下载
3. 点击已下载的配置，设为使用中（✔️）
4. 首页添加你自己的节点或订阅
5. 连通性测试，选择可用节点连接

或者扫描二维码：

<img width="200" height="200" alt="Shadowrocket 配置二维码" src="./assets/shadowrocket-config-qr.png" />

## 仓库结构

| 路径 | 作用 |
|------|------|
| [Shadowrocket.conf](./Shadowrocket.conf) | 主配置文件（约 7,200 条规则 / 10 个远程引用 / ~153 KB，无广告拦截、无 MITM、`ipv6 = false`、`dns-direct-system = true`、单路 DoH） |
| [AI.list](./AI.list) | 自维护的纯域名 AI 服务规则集（ChatGPT/OpenAI、Google AI/Gemini/Antigravity、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity 等） |
| [modules/WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule) | 可选模块：补回 `wold` / `WestData` 订阅丢失的国内专线 `[Host]` 映射（无 MITM） |
| [modules/YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule) | 可选模块：低开销 YouTube 接口层去广告（不解密视频流 `*.googlevideo.com`） |
| [modules/XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule) & [modules/x-ads-clean.js](./modules/x-ads-clean.js) | 可选模块：裁剪 X/Twitter GraphQL 时间线响应中的推广条目 |
| [assets/shadowrocket-config-qr.png](./assets/shadowrocket-config-qr.png) | 主配置导入二维码 |
| [assets/wold-relay-host-qr.png](./assets/wold-relay-host-qr.png) | `WoldRelayHost` 模块一键导入二维码 |

## 策略组说明

| 策略组 | 类型 | 默认策略 | 说明 |
|--------|------|----------|------|
| 🚀 节点选择 | 手动选择 | `PROXY` | Home 页主策略，可跟随当前节点，也可切到各地区自动测速组或直连 |
| 🇭🇰 香港节点 | 自动测速 | 最低延迟节点 | 大小写不敏感匹配香港节点（含 `HK01`/`HK_01`、`深港/沪港/京港/广港/莞港`，排除任意位置的信息提示节点）；每 8 小时测速 |
| 🇹🇼 台湾节点 | 自动测速 | 最低延迟节点 | 自动匹配台湾节点（含 `🇨🇳 Taiwan`、`深台/沪台/京台/广台`）；每 8 小时测速 |
| 🇯🇵 日本节点 | 自动测速 | 最低延迟节点 | 自动匹配日本节点（含简繁城市名、`深日/沪日/京日/广日/莞日`，放行 `日本 群马`）；每 8 小时测速 |
| 🇸🇬 新加坡节点 | 自动测速 | 最低延迟节点 | 自动匹配新加坡节点（含 `深新/沪新/京新/广新`）；每 8 小时测速 |
| 🇬🇧 英国节点 | 自动测速 | 最低延迟节点 | 自动匹配英国节点（含 `UK`/`GB`/`GBR`，无逗号正则避开 `100GB`/`100 GB`/`1 GB/s` 流量与带宽单位）；每 8 小时测速 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 最低延迟节点 | 自动匹配澳大利亚节点（含简繁城市名如 `悉尼`/`雪梨`）；每 8 小时测速 |
| 🇺🇸 美国节点 | 自动测速 | 最低延迟节点 | 自动匹配美国节点（含英文/简繁城市名与 `深美/沪美/京美/广美/莞美`，排除 `Latin/South/Central/North America`）；每 8 小时测速 |
| 🌐 其他节点 | 自动测速 | 最低延迟节点 | 严格匹配前 7 个地区之外且非信息/空白行的节点（无逗号正则，放行 `High Bandwidth` 类正常节点）；每 8 小时测速 |
| 🤖 AI 服务 | 手动选择 | 🚀 节点选择 | ChatGPT/OpenAI、Google AI（Gemini / Gemini Notebook / AI Studio / `ai.dev` / Antigravity）、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity 等（支持非香港地区切换） |
| 💰 金融交易 | 手动选择 | 🇹🇼 台湾节点 | OKX、Bybit、Binance（含 `binance.vision`）、Polymarket、TradingView（含 widget）、CoinGlass 独立分组（首项台湾、次项日本；注：`select` 不会自动切换故障节点，且 Polymarket 官方当前将日本列为仅平仓地区，平台可用性以各平台地区政策为准） |
| 📹 油管视频 | 手动选择 | 🚀 节点选择 | YouTube 主业务分流（支持全部地区组），不含视频流去广告 |
| 🔍 谷歌服务 | 手动选择 | 🚀 节点选择 | Google 搜索、Play、Drive、Gmail 等常规谷歌服务（AI 相关域已统一抽至 `🤖 AI 服务`） |
| Ⓜ️ 微软服务 | 手动选择 | 🚀 节点选择 | Microsoft 海外服务（国内 `.cn`、世纪互联 `21v*`、`cn.bing.com` 与 14 条 Apple 专属 `akadns`/`edgesuite` 已前置分流） |
|  Apple服务 | 手动选择 | `DIRECT` | App Store、iCloud、系统服务等默认直连（4 个纯苹果主域置顶，其余 `Apple_Domain.list` 后置防共享 CDN 劫持） |
|  Apple推送 | 手动选择 | `DIRECT` | APNs 推送域名（`push.apple.com`、`*push-apple.com.akadns.net`）与 Apple `17.0.0.0/8` TCP 5223 独立分组，必要时可切到代理 |
| 📲 电报消息 | 手动选择 | 🚀 节点选择 | Telegram 分流（支持单独切换新加坡/香港等地区组） |
| 🐱 代码托管 | 手动选择 | 🚀 节点选择 | GitHub 代码托管与开发资源（支持全部地区组） |
| 🏠 私有网络 | 手动选择 | `DIRECT` | 局域网、反向 DNS、Tailscale（`ts.net` / `100.64.0.0/10`）、路由器管理域与私有地址直连 |
| 🔒 国内服务 | 手动选择 | `DIRECT` | 国内高频热路径、国内站点、DeepSeek、ZA Bank 与 `GEOIP CN` 默认直连 |
| 🌍 海外网站 | 手动选择 | 🚀 节点选择 | 高频海外主站与多域名直通列表（X、Linux.do、Yahoo Finance、Termius、Reddit、PayPal、Wikipedia、Cloudflare） |
| 🐟 漏网之鱼 | 手动选择 | 🚀 节点选择 | 未命中任何规则时的兜底策略 |

## 分流规则

规则从上到下匹配，命中后停止。主配置移除了 3.8 万条 `AdvertisingLite`（避免不开 MITM 收益低却引发 App 后台 `REJECT` 重试）以及 3.5 万条 `Global_Domain`（改用精简高频海外直通列表 + `GEOIP CN` / `FINAL` 兜底），同时将局域网有效域名、国内高频热路径、4 个纯苹果主域、纯域名 `AI.list`、金融与高频海外合并为顶部无打断连续哈希块，并将 `Apple_Domain.list` 置于 `Microsoft.list` 之后（避免 `akadns.net` / `crashlytics.com` 遮蔽海外业务），总规则量约 **7,190 条（仅 10 个远程规则集）**。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🏠 本地域名、反向 DNS、Tailscale 与路由器域（内联精简自 `Lan.list`） | DIRECT |
| 2 | 🔒 国内高频热路径快车道 + 显式直连例外（54 条纯域名） | DIRECT |
| 3 |  Apple推送域名（`push.apple.com`）+ 4 个纯苹果核心域（`apple.com`、`icloud.com`、`mzstatic.com`、`cdn-apple.com`） | DIRECT |
| 4 | 🤖 AI 服务（纯域名 `AI.list`，含 OpenAI、Google AI、Claude、Copilot、Cursor、Grok 等） | 节点选择 |
| 5 | 💰 金融交易（21 条纯域名：OKX、Bybit、Binance 含 `binance.vision`、Polymarket、TradingView 含 widget、CoinGlass） | 台湾节点 |
| 6 | 🌍 高频海外网站直通列表（21 条纯域名：X、Linux.do、Yahoo Finance、Termius、Reddit、PayPal、Wikipedia、Cloudflare） | 节点选择 |
| 7 | 🏠 私有 IP 网段、 Apple推送 IP（Apple `17.0.0.0/8` TCP 5223）与微信 HTTP DNS IP（`119.29.29.98/31`） | DIRECT |
| 8 | 📲 电报消息（`Telegram.list`）与 🐱 代码托管（`GitHub.list`） | 节点选择 |
| 9 | 📹 油管视频（`YouTube.list`） | 节点选择 |
| 10 | 🔒 Google 中国区实测可直连资源（`gstatic.cn`、`gvt1/2-cn.com`、`recaptcha-cn.net`；超时域 `fonts.gstatic.cn` 已前置走谷歌组） | DIRECT |
| 11 | 🔍 谷歌服务（上游 `Google.list`） | 节点选择 |
| 12 | 🔒 中国大陆 `.cn`、世纪互联（`21v*`）、`cn.bing.com` 与 14 条 Apple 专属 `akadns`/`edgesuite` 保护例外 | DIRECT |
| 13 | Ⓜ️ 微软服务（`Microsoft.list`） | 节点选择 |
| 14 |  Apple 其余域名 + 🔒 国内服务域名 + 兜底关键词/UA（`Apple_Domain` → `China_Domain` → `Apple.list` → `China.list`） | DIRECT |
| 15 | `GEOIP,CN` | DIRECT |
| 16 | 🐟 漏网之鱼（`FINAL` 兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 上游规则集（`Apple`、`YouTube`、`Google`、`Telegram`、`GitHub`、`Microsoft`、`China`，自动跟随上游更新；`Lan.list` 有效规则已内联减少 1 次远程拉取）
- 本仓库自维护 [AI.list](./AI.list) — 纯域名 AI 服务规则（含 OpenAI、Google AI、Claude 等，已移除陈旧关键词、通用第三方 SaaS 域名和历史单机 IP）

## 核心设计特点

- **极简轻量与零冲突热路径**：总规则数由 80,596 条精简至约 7,190 条（远程规则集仅 10 个），顶部合并为局域网 + 国内热路径 + 苹果核心 + 纯域名 AI + 金融 + 高频海外的无打断纯域名块，并将 `Apple_Domain.list` 后置到 `Microsoft`/`Google` 之后以消除 `akadns.net` / `crashlytics.com` 误劫持；注意在 iOS VPN Tunnel 模式下，`DIRECT` 流量仍会经过虚拟网卡转发，实际整机续航需在真机相同网络/负载下对比整机掉电评估。
- **单路官方 DoH 与局域网兼容**：`dns-direct-system = true` 让命中直连规则的域名直接走系统 DNS；需要本地解析判断 `GEOIP,CN` 时走 DNSPod 官方推荐的单路 DoH（`https://doh.pub/dns-query`，自带 `1.12.12.12` / `120.53.53.53` 双 Anycast IP 容灾），主端不可用时自动回退 `fallback-dns-server = system`（注：国内 DoH 不能保证完全无污染）；为公共 Wi-Fi 认证（`captive.apple.com`、`msftconnecttest.com`、`msftncsi.com`）、iOS NTP 校时（`time.apple.com`、`time-*.apple.com`、`*.time.apple.com`、`*.ntp.org`）及微信资源返回真实 IP。
- **DNS 劫持与 QUIC 控制**：劫持常见公共 DNS 的 53 端口查询（注意 App 内置加密 DoH 不会被 53 端口劫持规则截获）；`block-quic = all-proxy` 仅对代理侧屏蔽 UDP/443，不影响国内直连 QUIC。
- **默认关闭 IPv6（`ipv6 = false`）**：避免 5G 双栈网络下的 AAAA 查询及部分 IPv6 路径兼容问题（若有纯 IPv6 节点或自建 IPv6 需求再改回 `true`）。
- **默认无广告拦截与 MITM**：减少后台重试耗电与证书兼容问题，需要时通过可选模块按需启用。

## 可选模块

- **[WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule)**（`wold` / `WestData` 订阅用户推荐）
  - **作用**：Shadowrocket 通过订阅导入节点时只会读取 `[Proxy]`，会丢失原订阅自带的 `[Host]` 映射。启用该模块后可补回这 3 条中转入口 CNAME 映射（无需 MITM 与证书）。注意：中转入口 DNS 会随机场调整而变化（例如 2026-12-14 实测北京与上海目标域解析至同一专线 IPv4，而广州目标域当前解析结果与原域名一致），排障断流时建议优先在**不同入口 IP**（或核实机场最新 `[Host]`）与不同订阅间对照，切勿硬编码固定 IP。
  - Raw 链接：`https://raw.githubusercontent.com/YuhangNie/Shadowrocket-Rules/main/modules/WoldRelayHost.Optional.sgmodule`
  - 扫描二维码一键导入模块：

  <img width="200" height="200" alt="Wold 国内专线 Host 模块二维码" src="./assets/wold-relay-host-qr.png" />

- **[YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule)**：仅精确拦截 `youtube.com`、`youtubei.googleapis.com` 等接口层广告路径，**不对 `*.googlevideo.com` 视频流启用 MITM**，避免全量视频解密带来的高发热、高耗电与 OOM。
- **[XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule)**：基于 [x-ads-clean.js](./modules/x-ads-clean.js) 裁剪 X/Twitter GraphQL 时间线中的推广条目；仅检查结构字段与非空 `promoted*` 元数据，跳过用户资料与子列表避免误删正常推文和会话流，且无广告时不重写响应体。

> 仅 YouTube / X 去广告模块需要安装并信任 Shadowrocket CA 证书（会增加耗电）；`WoldRelayHost` 模块仅含 `[Host]` 映射，无需 MITM。

## 推荐 iPhone 客户端配套设置（省电与防断流）

| 设置位置 | 推荐值 | 原因 |
|---------|--------|------|
| Shadowrocket → 订阅编辑页 → `TCP Fast Open` | **Off** | 避免移动 5G / 防火墙丢弃带数据 SYN 包引发 1~3 秒超时卡顿或半开僵死 |
| Shadowrocket → 设置 → 按需求连接 → `Always On` | **Off**（按需） | 降低 Wi-Fi ↔ 5G 切换瞬间 iOS `nehelper` 隧道假死概率与弱网重连耗电 |
| Shadowrocket → 设置 → 按需求连接 → `睡眠时断开` | **Off** | 避免锁屏反复断连重连 |
| Shadowrocket → 数据 → 代理日志 | **Off**（平时） | 日志会实时写入 SQLite + FTS3 全文倒排索引，重度联网时非常耗电；仅排查故障时临时开启 |
| iOS 设置 → 通用 → 后台 App 刷新 → Shadowrocket | **Off** | VPN 隧道在独立系统扩展进程中运行，关闭主 App 后台刷新不影响常驻且更省电 |
| iOS 设置 → 蜂窝网络 → 语音与数据 | **自动 5G** | 减少弱 5G 信号下的基带射频耗电 |
| 代理节点协议选择 | **Trojan / VLESS-TCP / Shadowsocks** | 相比 `Hysteria2 / TUIC` 等高频 UDP 协议，TCP 协议在移动 5G 下更不易触发 UDP QoS 断流且待机更省电 |

> **大流量场景自动断连方案**：如果实测确认长时间刷抖音/红果等国内高清视频时 VPN 隧道转发带来明显额外掉电，可用 iOS 自带 **快捷指令 → 自动化 → App** 按需切换（注意测试切换瞬间对其他后台 App 连接与通知的影响）。

## 常见问题排查与维护手册

### 1. 国外网站突然全断、国内 App 正常（断流定位法）
遇到断流时**先不要开关飞行模式**，按以下 2 步 10 秒定位根因：
1. **点首页「连通性测试」并尝试切换另一个不同订阅的节点**：
   - 若换另一个订阅立刻通 → 说明是**原订阅的入口服务器与当前运营商链路故障/被限流**（例如 `wold` 没开 `WoldRelayHost` 模块导致裸连海外备胎 IP）。
   - 若所有不同订阅的节点全超时 → 检查是否开启了 `Always On` / `IPv6` / `TFO`，或 iOS 弱网切换导致本地网络栈异常。
2. **`WoldRelayHost` 模块维护**：如果未来 `wold` 机场更换了国内中转域名导致节点无法连接，先在 Shadowrocket 模块页临时关闭 `Wold Domestic Relay` 验证，再对照机场最新下发的 `WestData.conf` `[Host]` 区块更新 [WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule) 中的 3 行映射即可。

### 2. Telegram / X 通知推送收不到（APNs 排查说明）
- **排查顺序**：在大陆直连网络下，同一台 iPhone 上有时会出现第三方电报客户端（如 Nagram）能收推送而官方 Telegram / X 收不到的现象。先排查 iOS 通知权限、专注模式（Focus），并在同一网络下对照开启/关闭隧道的推送表现（Apple 官方文档仅说明 APNs 端口 5223 / 443 机制，无法证实特定官方 App 是否被服务端按区域限制）。
- **两种取舍方案**：
  - **省电稳定优先（当前默认）**：保持 Shadowrocket → 设置 → 隧道里的「包含所有网络」与「包含 APNs」为**关闭**，` Apple推送` 保持 `DIRECT`。电报改用 Nagram 等第三方客户端即可稳定直连收推送，不影响个人热点与续航。
  - **刚需官方 Telegram / X 推送**：在 Shadowrocket → **设置 → 隧道**开启「包含所有网络」与「包含 APNs」（若显示「排除 APNs」则关闭排除），把策略组 **` Apple推送`** 切到 `🚀 节点选择`，然后**开关一次飞行模式**重建 `apsd` 长连接。*代价：后台耗电增加、开个人热点可能异常、全机通知强依赖代理节点稳定性。*

### 3. 第三方 App 报 `Protocol unavailable` 或连接超时（如 LinuxDo 客户端）
- 部分 App 内置了独立 `Encrypted DNS (DoH)`（例如默认指向 `223.5.5.5`）。阿里 DNS 对 `linux.do` 等站点会返回 DNS 污染假 IP，且 App 内置 DoH 会绕过 Shadowrocket 的域名分流引发 TUN 冲突。
- **解决**：开启 Shadowrocket 使用时，在对应 App 的网络设置中**关闭内置 DoH**（改回使用系统 DNS），统一交给 Shadowrocket 代理。

### 4. ChatGPT 语音通话偶发连不上（独立选区注意事项）
- OpenAI 实时语音优先使用纯 IP 的 UDP 3478（可回退 TCP 443），缺少域名信息时会落入 `🐟 漏网之鱼`。
- 当 `🤖 AI 服务` 与 `🐟 漏网之鱼` 同走默认 `🚀 节点选择` 时出口一致，通常不受影响；若你把 `🤖 AI 服务` 单独切到其他地区且语音异常，临时让两者选用同一个支持 UDP 的节点即可（不建议将 859 条动态语音 IP 硬编码进规则）。

### 5. 日常维护约定
- **新增高频国内直连域名**：加入 [Shadowrocket.conf](./Shadowrocket.conf) 顶部第 2 优先级的国内热路径/显式直连区块（避免落入 `GEOIP,CN` 重复查询）。
- **新增高频海外直通域名**：加入 [Shadowrocket.conf](./Shadowrocket.conf) 顶部第 6 优先级的 `🌍 海外网站` 列表（避免落入 `FINAL` 前多做一次本地 DoH + GEOIP 查询）。
- **新增 AI 服务域名（含 OpenAI / Google AI / Claude 等）**：统一维护在纯域名列表 [AI.list](./AI.list) 中，不添加 `DOMAIN-KEYWORD`，避免放入通用第三方 SaaS 宽泛后缀（如 `intercom.io`、`statsig.com`、`stripe.com`）与硬编码动态 IP。
- **敏感与临时文件切勿入库**：排查时导出的 Shadowrocket 代理日志（`*.db`、`*.db-wal`、`*.db-shm`）、含密码/订阅 Token 的机场配置（`*.yaml`、`WestData*.conf`）、个人书签导出（`bookmarks*.html`）及临时审计报告（`test*.md`）用完务必删除，切勿提交到公开仓库。

## License

MIT
