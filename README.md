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
| [assets/shadowrocket-config-qr.png](./assets/shadowrocket-config-qr.png) | 主配置导入二维码 |
| [assets/wold-relay-host-qr.png](./assets/wold-relay-host-qr.png) | `WoldRelayHost` 模块一键导入二维码 |

## 策略组说明

| 策略组 | 类型 | 默认策略 | 说明 |
|--------|------|----------|------|
| 🚀 节点选择 | 手动选择 | `PROXY` | Home 页主策略，可跟随当前节点，也可切到各地区自动测速组或直连 |
| 🇭🇰 香港节点 | 自动测速 | 最低延迟节点 | 大小写不敏感匹配香港节点（含 `HK01`/`HK_01`、`深港/沪港/京港/广港/莞港`，自动跳过中转入口词归至落地地区，放行 `流量倍率`/`测试专线` 并排除信息节点）；每 8 小时测速 |
| 🇹🇼 台湾节点 | 自动测速 | 最低延迟节点 | 自动匹配台湾节点（含 `🇨🇳 Taiwan`、`深台/沪台/京台/广台`）；每 8 小时测速 |
| 🇯🇵 日本节点 | 自动测速 | 最低延迟节点 | 自动匹配日本节点（含简繁城市名、`深日/沪日/京日/广日/莞日`，放行 `日本 群马`）；每 8 小时测速 |
| 🇸🇬 新加坡节点 | 自动测速 | 最低延迟节点 | 自动匹配新加坡节点（含 `深新/沪新/京新/广新`）；每 8 小时测速 |
| 🇬🇧 英国节点 | 自动测速 | 最低延迟节点 | 自动匹配英国节点（含 `UK`/`GB`/`GBR`，无逗号正则避开 `100GB`/`100 GB`/`1 GB/s` 流量与带宽单位）；每 8 小时测速 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 最低延迟节点 | 自动匹配澳大利亚节点（含简繁城市名如 `悉尼`/`雪梨`）；每 8 小时测速 |
| 🇺🇸 美国节点 | 自动测速 | 最低延迟节点 | 自动匹配美国节点（含英文/简繁城市名与 `深美/沪美/京美/广美/莞美`，排除 `Latin/South/Central/North America`）；每 8 小时测速 |
| 🌐 其他节点 | 自动测速 | 最低延迟节点 | 严格匹配前 7 个地区之外且非信息/空白行的节点（无逗号正则，放行 `High Bandwidth` 类正常节点）；每 8 小时测速 |
| 🤖 AI 服务 | 手动选择 | 🚀 节点选择 | ChatGPT/OpenAI、Google AI（Gemini / Gemini Notebook / AI Studio / `ai.dev` / Antigravity）、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity 等（支持非香港地区切换） |
| 💰 金融交易 | 手动选择 | 🇹🇼 台湾节点 | OKX、Bybit、Binance（含 `binance.vision`）、Polymarket、TradingView（含 widget）、CoinGlass 独立分组（首项台湾、次项日本；注：`select` 不会自动切换故障节点，且 Polymarket 官方当前将日本列为仅平仓地区，平台可用性以各平台地区政策为准） |
| 🎮 游戏服务 | 手动选择 | 🇭🇰 香港节点 | 皇室战争国际服（Clash Royale）默认走香港，可切换台湾、日本、新加坡、节点选择或直连。共享的 Supercell ID 登录域名沿用原有分流。UDP 9339 规则不限于皇室战争，所选代理节点须支持 UDP，否则连接会被拒绝。 |
| 📹 油管视频 | 手动选择 | 🚀 节点选择 | YouTube 主业务分流（支持全部地区组），不含视频流去广告 |
| 🔍 谷歌服务 | 手动选择 | 🚀 节点选择 | Google 搜索、Play、Drive、Gmail 等常规谷歌服务（AI 相关域已统一抽至 `🤖 AI 服务`） |
| Ⓜ️ 微软服务 | 手动选择 | 🚀 节点选择 | Microsoft 海外服务（国内 `.cn`、世纪互联 `21v*`、`cn.bing.com` 与 17 条 Apple 专属 `akadns`/`edgesuite` 已前置分流） |
|  Apple服务 | 手动选择 | `DIRECT` | App Store、iCloud、系统服务等默认直连（4 个纯苹果主域置顶，其余 `Apple_Domain.list` 后置防共享 CDN 劫持） |
|  Apple推送 | 手动选择 | `DIRECT` | APNs 推送域名（`push.apple.com`、`*push-apple.com.akadns.net`）与 Apple `17.0.0.0/8` TCP 5223 独立分组，必要时可切到代理 |
| 📲 电报消息 | 手动选择 | 🚀 节点选择 | Telegram 分流（支持单独切换新加坡/香港等地区组） |
| 🐱 代码托管 | 手动选择 | 🚀 节点选择 | GitHub 代码托管与开发资源（支持全部地区组） |
| 🏠 私有网络 | 手动选择 | `DIRECT` | 局域网、反向 DNS、Tailscale（`ts.net` / `100.64.0.0/10`）、路由器管理域与私有地址直连 |
| 🔒 国内服务 | 手动选择 | `DIRECT` | 国内高频热路径、国内站点、DeepSeek、ZA Bank 与 `GEOIP CN` 默认直连 |
| 🌍 海外网站 | 手动选择 | 🚀 节点选择 | 高频海外主站与多域名直通列表（X、Linux.do、Yahoo Finance、Termius、Reddit、PayPal、Wikipedia、Cloudflare） |
| 🐟 漏网之鱼 | 手动选择 | 🚀 节点选择 | 未命中任何规则时的兜底策略 |

## 分流规则

规则从上到下匹配，命中后停止。主配置移除了 3.8 万条 `AdvertisingLite`（避免不开 MITM 收益低却引发 App 后台 `REJECT` 重试）以及 3.5 万条 `Global_Domain`（改用精简高频海外直通列表 + `GEOIP CN` / `FINAL` 兜底），同时将局域网有效域名、国内高频热路径、4 个纯苹果主域、纯域名 `AI.list`、金融、游戏与高频海外合并为顶部无打断连续哈希块，并将 `Apple_Domain.list` 置于 `Microsoft.list` 之后（避免 `akadns.net` / `crashlytics.com` 遮蔽海外业务），总规则量约 **7,200 条（仅 10 个远程规则集）**。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🏠 本地域名、反向 DNS、Tailscale 与路由器域（内联精简自 `Lan.list`） | DIRECT |
| 2 | 🔒 国内高频热路径快车道 + 显式直连例外（54 条纯域名） | DIRECT |
| 3 |  Apple推送域名（`push.apple.com`）+ 4 个纯苹果核心域（`apple.com`、`icloud.com`、`mzstatic.com`、`cdn-apple.com`） | DIRECT |
| 4 | 🤖 AI 服务（纯域名 `AI.list`，含 OpenAI、Google AI、Claude、Copilot、Cursor、Grok 等） | 节点选择 |
| 5 | 💰 金融交易（23 条纯域名：OKX 含 `h64/aa.online-metrix.net`、Bybit、Binance 含 `binance.vision`、Polymarket、TradingView 含 widget、CoinGlass） | 台湾节点 |
| 6 | 🎮 游戏服务（`clashroyaleapp.com`、`clashroyale.com` 及其子域名，精确匹配 `clashroyale.inbox.supercell.com`、`clashroyale-api.inbox.supercell.com` 和 `royale-static.inbox.supercell.com`） | 香港节点 |
| 7 | 🌍 高频海外网站直通列表（21 条纯域名：X、Linux.do、Yahoo Finance、Termius、Reddit、PayPal、Wikipedia、Cloudflare） | 节点选择 |
| 8 | 🏠 私有 IP 网段、 Apple推送 IP（Apple `17.0.0.0/8` TCP 5223）与微信 HTTP DNS IP（`119.29.29.98/31`） | DIRECT |
| 8.1 | 🎮 游戏服务（UDP 目标端口 `9339`，含纯 IP 连接） | 香港节点 |
| 9 | 📲 电报消息（`Telegram.list`）与 🐱 代码托管（`GitHub.list`） | 节点选择 |
| 10 | 📹 油管视频（`YouTube.list`） | 节点选择 |
| 11 | 🔒 Google 中国区实测可直连资源（`gstatic.cn`、`gvt1/2-cn.com`、`recaptcha-cn.net`；超时域 `fonts.gstatic.cn` 已前置走谷歌组） | DIRECT |
| 12 | 🔍 谷歌服务（上游 `Google.list`） | 节点选择 |
| 13 | 🔒 中国大陆 `.cn`、世纪互联（`21v*`）、`cn.bing.com` 与 17 条 Apple 专属 `akadns`/`edgesuite` 保护例外 | DIRECT |
| 14 | Ⓜ️ 微软服务（`Microsoft.list`） | 节点选择 |
| 15 |  Apple 其余域名 + 🔒 国内服务域名 + 兜底关键词/UA（`Apple_Domain` → `China_Domain` → `Apple.list` → `China.list`） | DIRECT |
| 16 | `GEOIP,CN` | DIRECT |
| 17 | 🐟 漏网之鱼（`FINAL` 兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 上游规则集（`Apple`、`YouTube`、`Google`、`Telegram`、`GitHub`、`Microsoft`、`China`，自动跟随上游更新；`Lan.list` 有效规则已内联减少 1 次远程拉取）
- 本仓库自维护 [AI.list](./AI.list) — 纯域名 AI 服务规则（含 OpenAI、Google AI、Claude 等，已移除陈旧关键词、通用第三方 SaaS 域名和历史单机 IP）

## 核心设计特点

- **极简轻量与零冲突热路径**：总规则数由 80,596 条精简至约 7,200 条（远程规则集仅 10 个），顶部合并为局域网 + 国内热路径 + 苹果核心 + 纯域名 AI + 金融 + 游戏 + 高频海外的无打断纯域名块，并将 `Apple_Domain.list` 后置到 `Microsoft`/`Google` 之后以消除 `akadns.net` / `crashlytics.com` 误劫持；结合下文 iOS Powerlog 硬件级实测，当前配置在纯 5G 常驻下自身芯片算力仅占整块电池 `~0.24%/天`，夜间锁屏待机净增量仅 `~0.3%–0.5%/8h`。
- **单路官方 DoH 与局域网兼容**：`dns-direct-system = true` 让命中直连规则的域名直接走系统 DNS；需要本地解析判断 `GEOIP,CN` 时走 DNSPod 官方推荐的单路 DoH（`https://doh.pub/dns-query`，自带 `1.12.12.12` / `120.53.53.53` 双 Anycast IP 容灾），主端不可用时自动回退 `fallback-dns-server = system`（注：国内 DoH 不能保证完全无污染）；为公共 Wi-Fi 认证（`captive.apple.com`、`msftconnecttest.com`、`msftncsi.com`）、iOS NTP 校时（`time.apple.com`、`time-*.apple.com`、`*.time.apple.com`、`*.ntp.org`）及微信资源返回真实 IP。
- **DNS 劫持与 QUIC 控制**：劫持常见公共 DNS 的 53 端口查询（注意 App 内置加密 DoH 不会被 53 端口劫持规则截获）；`block-quic = all-proxy` 仅对代理侧屏蔽 UDP/443，不影响国内直连 QUIC。
- **默认关闭 IPv6（`ipv6 = false`）**：避免 5G 双栈网络下的 AAAA 查询及部分 IPv6 路径兼容问题（若有纯 IPv6 节点或自建 IPv6 需求再改回 `true`）。
- **明文 OCSP 与系统兼容（`skip-proxy`）**：将 `ocsp.digicert.com`、Apple 官方证书校验域（`ocsp.apple.com`、`certs.apple.com`、`crl.apple.com`）及常见 CA OCSP 域加入 `skip-proxy`，跳过 Shadowrocket 7 层本地 HTTP 代理直通 TUN 4 层透传，避免 iOS `com.apple.trustd` 在 App Store 切换 Apple ID 时因明文 HTTP 代理中转不兼容导致 OCSP 重试风暴与登录卡死。
- **无广告拦截与无 MITM**：减少后台重试耗电、证书兼容问题与 50 MB 扩展内存压力。

## 真机功耗实测与对比（iOS Powerlog 硬件级数据）

以下数据提取自 iPhone 真机导出的 `sysdiagnose` 系统硬件功耗数据库（`Powerlog SQLite` + 3 份历史 `BatteryUI` 快照 + `JetsamEvent` 日志），覆盖 **17 个完整自然日统计、14.3 天逐小时硬件供电轨能耗以及 40.6 小时原始电量计与网络唤醒采样**。

- **实测硬件与网络基线**：满充电池总能量 `13.35 Wh`（`13,348 mWh`，每 `1%` 电量 ≈ `133.5 mWh`）；40.6 小时原始采样期间为 **100% 纯 5G 蜂窝网络（Wi-Fi 流量 `0.0 MB`）**，属于对 VPN 隧道最严苛的功耗场景。

### 1. 当前最优版 24h 常驻 vs 不常驻（按需开启 / 关代理）

#### A. 纯锁屏夜间待机对比（`01:00–07:00`，严格过滤亮屏：`Display < 2 mWh`）

| 阶段 | 样本时长 | 整机均值 (`mWh/h`) | 整机中位 (`mWh/h`) | 折合掉电 (`%/h`) | 整机 5G 基带 (`mWh/h`) | 隧道自身算力 (`mWh/h`) | 相对关代理净增量 |
|---|---:|---:|---:|---:|---:|---:|---|
| **不常驻 / 关代理** | 8h | `97.0` | `98.8` | `0.73%` | `35.2` | `0.00` | 基准 |
| **刚开 24h 常驻（优化前）** | 10h | `113.6` | `107.7` | `0.85%` | `49.3` | `0.64` | `+16.6 mWh/h`（中位 `+8.9`） |
| **规则优化迭代中** | 18h | `106.5` | `102.2` | `0.80%` | `44.8` | `0.79` | `+9.5 mWh/h`（中位 `+3.4`） |
| **当前最优版 24h 常驻** | 23h | **`104.9`** | **`103.1`** | **`0.79%`** | **`40.3`** | **`0.32`** | **`+7.9 mWh/h`（中位 `+4.3`）** |

- **原始电量计连续夜间校验（5G + 当前最优版常驻）**：连续两晚 6 小时锁屏分别掉电 `5%`（`0.83%/h`，`~126 mW`，深度睡眠占比 **`97.6%`**）与 `8%`（`1.33%/h`，其中深睡 4 小时仅 `0.75%/h`，清晨消息集中唤醒拉高末小时，深度睡眠占比 **`96.6%`**）。
- **结论**：相比不开代理，当前最优版常驻的纯锁屏额外耗电仅 **`+4.3 ~ +7.9 mWh/h`**，即 **整夜 8 小时锁屏仅多消耗 `0.3% ~ 0.5%` 电池电量**，相比优化前刚开常驻的增量下降了一半以上。

#### B. 全天综合使用对比（17 个完整自然日，已扣除个人热点能耗）

| 阶段 | 完整天数 | 日均总掉电 | 扣热点净耗电 (`mWh`) | 日均亮屏 | 每亮屏小时净耗电 | 整机 5G 基带 (`mWh`) | Shadowrocket 归因基带 (`mWh`) | Shadowrocket 芯片算力 (`mWh`) | 后台活跃时长 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **不常驻（按需开启）** | 6 天 | `133.5%` | `16,953` | `7.77h` | `2,228 mWh/h` | `4,345` | `810` | `12.9` (`0.10%`) | `1.71h` |
| **24h 常驻（优化前）** | 2 天 | `125.0%` | `15,989` | `7.40h` | `2,164 mWh/h` | `4,542` | `2,519` | `41.8` (`0.31%`) | `8.95h` |
| **24h 常驻（优化中）** | 4 天 | `123.2%` | `15,883` | `8.76h` | `1,838 mWh/h` | `5,273` | `2,143` | `53.9` (`0.40%`) | `9.82h` |
| **当前最优版 24h 常驻** | 5 天 | **`124.8%`** | **`16,018`** | **`8.58h`** | **`1,915 mWh/h`** | **`5,172`** | **`2,125`** | **`32.3` (`0.24%`)** | **`9.25h`** |

- **全天未观测到整机续航劣化**：开启常驻后（含日均亮屏增加约 `0.8h` 的情况下），扣热点全天总耗电反而略低于不常驻阶段，说明决定日常总续航的主导因素仍是**亮屏时长、视频播放、5G 信号与个人热点**，而非轻量代理本身。

### 2. 拆解电池页「13%–25%」高占比的真相（走代理 App vs 走直连 App 归因对比）

iOS 系统电池页显示的 Shadowrocket 占比并非全部是其自身消耗。从 14.3 天逐小时硬件供电轨（`RootNodeEnergy`）与 40.6 小时纯 5G 流量归属（`UsageDiff`）可以看到明显的**基带归因转移现象**：

| 统计对象（匿名分组汇总） | 14.3 天总归因能耗 (`mWh`) | 5G 基带 `BB` (`mWh`) | 基带占比 | 芯片算力 / 屏幕等非基带 (`mWh`) | 40.6h 蜂窝流量归属（下行 / 上行） |
|---|---:|---:|---:|---:|---|
| **`Shadowrocket.PacketTunnel`** | **`29,991.4`** | **`29,571.9`** | **`98.6%`** | **`419.4`（仅 `1.4%`）** | `2,412.6 MB` / `1,381.9 MB` |
| **走代理 App 汇总**（8 个代表性海外/AI App） | `17,382.7` | **`138.5`** | **`0.8%`** | `17,244.2`（CPU + 屏幕为主） | `1.6 MB` / `0.1 MB` |
| **走直连 App 汇总**（7 个代表性国内高频 App） | `112,986.9` | **`32,728.6`** | **`29.0%`** | `80,258.3` | `3,299.5 MB` / `67.1 MB` |

- **归因机制一目了然**：
  - 走代理 App 的物理 5G 套接字由 `PacketTunnel` 代为建立，因此它们的 5G 射频流量与基带耗电几乎 **100% 记到了 Shadowrocket 账上**（自身名下基带占比仅 `0.8%`），而走直连 App 仍有大量流量直接归属原 App（自身基带占比 `29.0%`）。
  - 对比不常驻（`AllBB = 4,345`）与刚常驻（`AllBB = 4,542`）：整机 5G 基带总功耗几乎没有暴涨，但 Shadowrocket 归因基带从 `810` 跃升至 `2,519 mWh`，同时其他 App 的基带归因等额下降——典型的**零和转移**。
- **Shadowrocket 自身真实开销极低**：
  - **芯片算力（`CPU + DRAM + RestOfSOC`）**：当前最优版日均仅 **`32.3 mWh`（占 100% 电池的 `0.24%`）**；40.7 小时累计 CPU 时间仅 `479 秒`（平均单核占用率 **`0.33%`**）。
  - **全天 24h 真实净增耗电估算**：叠加自身芯片算力（`~32 mWh/天`）与 5G 长连接保活/TCP 心跳唤醒带来的基带增量（夜间实测 `+4.3 ~ +7.9 mWh/h`），24h 常驻相对不常驻的**真实额外净耗电约 `200 ~ 500 mWh/天`（折合整块电池 `1.5% ~ 3.8%`）**，远低于系统电池页表观的 `13%–25%`。

### 3. 底层健康度体检（唤醒、内存与稳定性）

- **网络唤醒来源透明且温和**：37.5 小时内 `723` 次蜂窝网络唤醒中，`PacketTunnel` 占 `593` 次（`82.0%`），全部为 `pdp_ip0`（5G）上的极小 TCP 包（`ACK` 均长 `8.1 B`、`PSH+ACK` 均长 `54.5 B`、`FIN+ACK`）；深睡期维持 `2–6 次/h`，整机深度睡眠占比高达 `96.6%–97.6%`，这正是夜间 `+5 mWh/h` 基带增量的物理来源，未见异常循环重连。
- **0 次 Jetsam OOM 强杀，内存水位极其健康**：40.6 小时重度纯 5G 使用内 `PacketTunnel` 零崩溃、零被系统 Jetsam 强杀；242 次 `CoalitionMemory` 采样显示真实 `phys_footprint`（`memory_anonmem_size`，已与 `JetsamEvent` 内核 `rpages` 对齐校验）最低 **`23.2 MB`**、均值 **`25.0 MB`**、峰值 **`27.4 MB`**（`JetsamEvent` 快照 `rpages = 25.9 MB`，`lifetimeMax = 26.6 MB`），距离 iOS NetworkExtension **50 MB 内存硬上限**仍有约 **`22.6–23.4 MB`** 充裕安全余量（无泄漏）。保持当前约 7,200 条轻量规则（`151.7 KB` 文本）且不开 MITM / 广告大表，是守住 50 MB 红线、杜绝隧道隐性 OOM 重启的关键。

> **样本局限说明**：上述结论中，硬件供电轨归因占比与内存水位基于 14.3–30 天 / 242 次采样，方向明确；但关代理与优化前常驻的夜间纯待机对照组各仅覆盖 **2 晚（8h / 10h）**，且 40.6h 细粒度采样全部处于**纯 5G 蜂窝环境（不含 Wi-Fi 场景）**，单晚差距已小于夜际自然标准差（`~16 mWh/h`）。如需更精确的 A/B 差值，可按下方方法在相同网络环境下补测 3–5 个不插电整晚。

### 4. 如何采集并复现真机功耗数据（macOS + Xcode）

1. 将 iPhone 通过数据线（或已配对的局域网）连接 Mac，查看设备名称或标识符：
   ```bash
   xcrun devicectl list devices
   ```
2. 触发并导出真机 `sysdiagnose` 诊断包（耗时约 2–5 分钟，过程中保持设备解锁/连接）：
   ```bash
   xcrun devicectl device sysdiagnose --device <设备名或UDID> --destination ~/Downloads
   ```
3. 解压导出的 `sysdiagnose_*.tar.gz` 后，核心功耗数据位于以下路径：
   - **硬件功耗数据库**：`logs/powerlogs/powerlog_*.PLSQL`（SQLite 格式，可用 `sqlite3` / Python 只读查询）
     - `PLAccountingOperator_Aggregate_RootNodeEnergy`：按小时（`timeInterval = 3600`）与按天（`86400`）记录各进程在 `BB`（基带）、`CPU`、`DRAM`、`Display` 等硬件供电轨的精确能耗（单位 `µWh`）
     - `PLBatteryAgent_EventBackward_Battery`：近 ~40 小时原始电量计（电压、电流、剩余容量 `mAh`、温度、充放电状态）
     - `PLNetworkAgent_EventPoint_Wake`：蜂窝/网络唤醒事件及对应进程 PID
     - `PLCoalitionAgent_EventPoint_CoalitionMemory`：`PacketTunnel` 等进程内存占用历史
   - **历史多日统计快照**：`logs/BatteryUIPlist/BatteryUISysdiagnose.plist`（及同目录升级前快照）
   - **内存强杀日志**：`crashes_and_spins/JetsamEvent-*.ips`（核查 `PacketTunnel` 是否触及 50 MB NE 内存红线）

> ⚠️ **隐私提醒**：`sysdiagnose` 包含设备标识符、网络日志、已安装 App 列表等敏感信息，仅限本地分析，**切勿上传或提交至公开仓库**。

## 可选模块

- **[WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule)**（`wold` / `WestData` 订阅用户推荐）
  - **作用**：Shadowrocket 通过订阅导入节点时只会读取 `[Proxy]`，会丢失原订阅自带的 `[Host]` 映射。启用该模块并配合主配置 `use-local-host-item-for-proxy = true`，可将 3 个中转入口指向国内专线 CNAME（无需 MITM 与证书）。实测 `st-grok-guangzhou` 长期解析至海外段且在移动 5G 下易触发限流（影响全部香港/台湾/新加坡节点），而上海国内电信专线（`st-grok-shanghai`）镜像开放了全部 61 个转发端口，因此模块已将广州入口并入 `st-grok-shanghai`（若上海专线维护，可随时改指 `st-grok-beijing` 联通专线或改回 `st-grok-guangzhou`，切勿硬编码固定 IP）。
  - Raw 链接：`https://raw.githubusercontent.com/YuhangNie/Shadowrocket-Rules/main/modules/WoldRelayHost.Optional.sgmodule`
  - 扫描二维码一键导入模块：

  <img width="200" height="200" alt="Wold 国内专线 Host 模块二维码" src="./assets/wold-relay-host-qr.png" />

> 该模块仅含 `[Host]` 映射，无需开启 MITM 或安装 CA 证书。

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
- **新增高频海外直通域名**：加入 [Shadowrocket.conf](./Shadowrocket.conf) 顶部第 7 优先级的 `🌍 海外网站` 列表（避免落入 `FINAL` 前多做一次本地 DoH + GEOIP 查询）。
- **新增 AI 服务域名（含 OpenAI / Google AI / Claude 等）**：统一维护在纯域名列表 [AI.list](./AI.list) 中，不添加 `DOMAIN-KEYWORD`，避免放入通用第三方 SaaS 宽泛后缀（如 `intercom.io`、`statsig.com`、`stripe.com`）与硬编码动态 IP。
- **敏感与临时文件切勿入库**：排查时导出的 Shadowrocket 代理日志（`*.db`、`*.db-wal`、`*.db-shm`）、含密码/订阅 Token 的机场配置（`*.yaml`、`WestData*.conf`）、个人书签导出（`bookmarks*.html`）及临时审计报告（`test*.md`）用完务必删除，切勿提交到公开仓库。

## License

MIT
