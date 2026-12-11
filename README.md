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
| [Shadowrocket.conf](./Shadowrocket.conf) | 主配置文件（约 7,300 条规则 / ~140 KB，无广告拦截、无 MITM、`ipv6 = false`、`dns-direct-system = true`、单路 DoH） |
| [AI.list](./AI.list) | 自维护的非 Google AI 服务规则集（ChatGPT、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity 等） |
| [modules/WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule) | 可选模块：补回 `wold` / `WestData` 订阅丢失的国内专线 `[Host]` 映射（无 MITM） |
| [modules/YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule) | 可选模块：低开销 YouTube 接口层去广告（不解密视频流 `*.googlevideo.com`） |
| [modules/XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule) & [modules/x-ads-clean.js](./modules/x-ads-clean.js) | 可选模块：裁剪 X/Twitter GraphQL 时间线响应中的推广条目 |
| [assets/shadowrocket-config-qr.png](./assets/shadowrocket-config-qr.png) | 主配置导入二维码 |
| [assets/wold-relay-host-qr.png](./assets/wold-relay-host-qr.png) | `WoldRelayHost` 模块一键导入二维码 |

## 策略组说明

| 策略组 | 类型 | 默认策略 | 说明 |
|--------|------|----------|------|
| 🚀 节点选择 | 手动选择 | `PROXY` | Home 页主策略，可跟随当前节点，也可切到各地区自动测速组或直连 |
| 🇭🇰 香港节点 | 自动测速 | 最低延迟节点 | 大小写不敏感匹配香港节点（兼容 `HK01`/`HK_01`，排除任意位置的流量/到期/公告信息节点）；命中后每 8 小时测速 |
| 🇹🇼 台湾节点 | 自动测速 | 最低延迟节点 | 自动匹配台湾节点（含 `🇨🇳 Taiwan` 类命名）；命中后每 8 小时测速 |
| 🇯🇵 日本节点 | 自动测速 | 最低延迟节点 | 自动匹配日本节点（含 `深日/沪日/京日` 专线简称）；命中后每 8 小时测速 |
| 🇸🇬 新加坡节点 | 自动测速 | 最低延迟节点 | 自动匹配新加坡节点；命中后每 8 小时测速 |
| 🇬🇧 英国节点 | 自动测速 | 最低延迟节点 | 自动匹配英国节点（含 `UK`/`GB`/`GBR`，并避开 `100GB` 类流量数字）；命中后每 8 小时测速 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 最低延迟节点 | 自动匹配澳大利亚节点；命中后每 8 小时测速 |
| 🇺🇸 美国节点 | 自动测速 | 最低延迟节点 | 自动匹配美国节点（含 `深美/沪美/京美` 专线简称）；命中后每 8 小时测速 |
| 🌐 其他节点 | 自动测速 | 最低延迟节点 | 匹配不属于以上地区且非信息提示的节点；命中后每 8 小时测速 |
| 🤖 AI 服务 | 手动选择 | 🚀 节点选择 | ChatGPT、Claude、Copilot、Cursor、Grok、OpenRouter、Perplexity、Poe、Mistral、Cohere、Meta AI、Midjourney 等（支持非香港地区切换） |
| 💰 金融交易 | 手动选择 | 🇹🇼 台湾节点 | OKX、Bybit、Binance、Polymarket、TradingView、CoinGlass、CoinAnk 独立分组（首项台湾、次项日本；注：`select` 不会自动切换故障节点，且 Polymarket 官方当前将日本列为仅平仓地区，平台可用性以各平台地区政策为准） |
| 📹 油管视频 | 手动选择 | 🚀 节点选择 | YouTube 主业务分流（支持全部地区组），不含视频流去广告 |
| 🔍 谷歌服务 | 手动选择 | 🚀 节点选择 | Google 搜索、Play、Gemini、AI Studio、NotebookLM、Antigravity 等（支持全部地区组） |
| Ⓜ️ 微软服务 | 手动选择 | 🚀 节点选择 | Microsoft 海外服务（国内 `.cn`、世纪互联 `21v*` 与 `cn.bing.com` 已前置直连） |
|  Apple服务 | 手动选择 | `DIRECT` | App Store、iCloud、系统服务等默认直连 |
|  Apple推送 | 手动选择 | `DIRECT` | APNs 推送域名（`push.apple.com`）与 TCP 5223 独立分组，必要时可切到代理 |
| 📲 电报消息 | 手动选择 | 🚀 节点选择 | Telegram 分流（支持单独切换新加坡/香港等地区组） |
| 🐱 代码托管 | 手动选择 | 🚀 节点选择 | GitHub、GitLab、Atlassian（支持全部地区组） |
| 🏠 私有网络 | 手动选择 | `DIRECT` | 局域网和私有地址直连 |
| 🔒 国内服务 | 手动选择 | `DIRECT` | 国内站点、国内 AI、ZA Bank（实测直连可防代理风控）与 `GEOIP CN` 默认直连 |
| 🌍 海外网站 | 手动选择 | 🚀 节点选择 | 高频海外主站与多域名直通列表（X、Linux.do、Yahoo Finance、Termius、Reddit、Discord、PayPal、Cloudflare、Wikipedia、Instagram 等） |
| 🐟 漏网之鱼 | 手动选择 | 🚀 节点选择 | 未命中任何规则时的兜底策略 |

## 分流规则

规则从上到下匹配，命中后停止。主配置移除了 3.8 万条 `AdvertisingLite`（避免不开 MITM 收益低却引发 App 后台 `REJECT` 重试耗电）以及 3.5 万条 `Global_Domain`（改用精简高频海外直通列表 + `GEOIP CN` / `FINAL` 兜底），同时在顶部前置了 42 条零冲突**国内高频热路径快车道**并将 `Apple_Domain` / `China_Domain` 置于对应规则集之前，总规则量约 **7,300 条（~140 KB，仅 11 个远程规则集）**，将日常手机流量的平均关键词/UA 扫描次数降低 **87%+**。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🏠 本地域名 / 反向 DNS（`localhost`、`.local`、`*.arpa`） | DIRECT |
| 2 | 🏠 局域网规则集（`Lan.list`） | DIRECT |
| 3 |  Apple推送（Apple `17.0.0.0/8` TCP 5223） | DIRECT |
| 4 | 🔒 国内高频热路径快车道 + 显式直连例外（微信/QQ、抖音/红果/字节 CDN/飞书、淘宝/支付宝、拼多多、B 站、京东、美团、小红书、知乎、网易云、豆包、DeepSeek、律动、金十数据、ZA Bank、微信 HTTP DNS IP） | DIRECT |
| 5 |  Apple推送域名（`push.apple.com`） | DIRECT |
| 6 |  Apple服务核心域名（`Apple_Domain.list`，1,559 条纯域名） | DIRECT |
| 7 | 🤖 AI 服务（自维护 `AI.list`） | 节点选择 |
| 8 | 💰 金融交易（OKX、Bybit、Binance、Polymarket、TradingView、CoinGlass、CoinAnk） | 台湾节点 |
| 9 | 🌍 高频海外网站直通列表（42 条零冲突核心及多域名：X、Linux.do/`ldstatic.com`、Yahoo Finance、Termius、Reddit、Discord、PayPal、Cloudflare 等） | 节点选择 |
| 10 | 📹 油管视频（`YouTube.list`） | 节点选择 |
| 11 | 🔒 Google 中国区实测可直连资源（`gstatic.cn`、`gvt1/2-cn.com`、`recaptcha-cn.net`） | DIRECT |
| 12 | 🔍 谷歌服务（上游 `Google.list` + 内联 `antigravity-unleash.goog`） | 节点选择 |
| 13 | 📲 电报消息（`Telegram.list`） | 节点选择 |
| 14 | 🐱 代码托管（`GitHub.list` + 内联 `GitLab`/`Atlassian`） | 节点选择 |
| 15 | 🔒 中国大陆 `.cn`、世纪互联（`21v*`）与 `cn.bing.com` | DIRECT |
| 16 | Ⓜ️ 微软服务（`Microsoft.list`） | 节点选择 |
| 17 | 🔒 国内服务域名 + 兜底关键词/UA（`China_Domain` → `Apple.list` → `China.list`） | DIRECT |
| 18 | `GEOIP,CN` | DIRECT |
| 19 | 🐟 漏网之鱼（`FINAL` 兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 上游规则集（`Apple`、`YouTube`、`Google`、`Telegram`、`GitHub`、`Microsoft`、`China`、`Lan`，自动跟随上游更新；`GitLab`/`Atlassian` 共 11 条已内联减少远程拉取）
- 本仓库自维护 [AI.list](./AI.list) — 精简非 Google AI 服务规则（已剔除通用第三方 SaaS 域名和历史单机 IP）

## 核心设计特点

- **极简轻量与热路径短路**：总规则数由 80,596 条精简至约 7,315 条（文本体积降低约 88%），并在规则顶部前置 45 条零冲突国内高频域名快车道、将 `Apple_Domain` 与 42 条高频海外域名置于关键词规则集之前、将纯关键词/UA 的 `Apple.list` 下沉至 `China_Domain` 之后，大幅减少规则匹配阶段的 CPU 开销与加载内存；注意在 iOS VPN Tunnel 模式下，`DIRECT` 流量仍会经过虚拟网卡转发，实际整机续航需在真机相同网络/负载下对比整机掉电评估。
- **单路加密 DoH 与局域网兼容**：`dns-direct-system = true` 让命中直连规则的域名直接走系统 DNS；需要本地解析判断 `GEOIP,CN` 时走单路 DNSPod DoH（`https://doh.pub/dns-query`，减少双路并发查询），主端不可用时自动回退 `fallback-dns-server = system`（注：国内 DoH 不能保证完全无污染，也不代表射频唤醒必然减半）；为公共 Wi-Fi 认证（`captive.apple.com`、`msftconnecttest.com`、`msftncsi.com`）、NTP 校时（`time.apple.com`、`*.ntp.org`）及微信资源返回真实 IP。
- **DNS 劫持与 QUIC 控制**：劫持常见公共 DNS 的 53 端口查询（注意 App 内置加密 DoH 不会被 53 端口劫持规则截获）；`block-quic = all-proxy` 仅对代理侧屏蔽 UDP/443，不影响国内直连 QUIC。
- **默认关闭 IPv6（`ipv6 = false`）**：消除中国移动等 5G 双栈网络下的 AAAA 双倍查询、冗余发包与切基站代理断流（若有纯 IPv6 节点或自建 IPv6 需求再改回 `true`）。
- **默认无广告拦截与 MITM**：减少后台重试耗电与证书兼容问题，需要时通过可选模块按需启用。

## 可选模块

- **[WoldRelayHost.Optional.sgmodule](./modules/WoldRelayHost.Optional.sgmodule)**（`wold` / `WestData` 订阅用户推荐）
  - **作用**：Shadowrocket 通过订阅导入节点时只会读取 `[Proxy]`，会丢失原订阅自带的 `[Host]` 映射，导致全部 63 个节点回退到海外日本备胎 IP（170~250ms，易被广东移动 5G 跨境阻断）。启用该模块后可恢复指向广州/上海国内高速专线入口的 CNAME 映射（无需 MITM 与证书）。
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

### 4. 日常维护约定
- **新增高频国内直连域名**：加入 [Shadowrocket.conf](./Shadowrocket.conf) 第 4 优先级的显式直连例外区块（避免落入 `GEOIP,CN` 重复查询）。
- **新增高频海外直通域名**：加入 [Shadowrocket.conf](./Shadowrocket.conf) 底部的 `🌍 海外网站` 列表（避免落入 `FINAL` 前多做一次本地 DoH + GEOIP 查询）。
- **新增非 Google AI 服务域名**：维护在 [AI.list](./AI.list) 中，避免放入通用第三方 SaaS 域名（如 `livekit.cloud`、`intercom.io`、`statsig.com`）与硬编码单机 IP。
- **敏感文件切勿入库**：排查时导出的 Shadowrocket 代理日志（`*.db`、`*.db-wal`、`*.db-shm`）及含密码/订阅 Token 的原始机场配置文件（`*.yaml`、`WestData.conf`）用完务必立即删除，切勿提交到公开仓库。

## License

MIT
