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
| 🛑 广告拦截 | 手动选择 | `REJECT` | 命中广告规则后拒绝请求；如果手动切成 `DIRECT`，广告规则会放行 |
| 🤖 AI 服务 | 手动选择 | 🚀 节点选择 | ChatGPT、Claude、Copilot、Grok、OpenRouter、Perplexity 等非 Google AI 服务，可切美国节点 |
| 📹 油管视频 | 手动选择 | 🚀 节点选择 | YouTube 主业务分流，不等于 YouTube 去广告 |
| 🔍 谷歌服务 | 手动选择 | 🚀 节点选择 | Google 搜索、Play、Gemini、AI Studio、NotebookLM 等 Google 域名 |
| Ⓜ️ 微软服务 | 手动选择 | 🚀 节点选择 | Microsoft 通用服务 |
|  Apple服务 | 手动选择 | `DIRECT` | App Store、iCloud、系统服务等默认直连 |
|  Apple推送 | 手动选择 | `DIRECT` | APNs 推送域名单独分组，必要时可手动切到节点 |
| 📲 电报消息 | 手动选择 | 🚀 节点选择 | Telegram 分流 |
| 🐱 代码托管 | 手动选择 | 🚀 节点选择 | GitHub、GitLab、Atlassian |
| 🏠 私有网络 | 手动选择 | `DIRECT` | 局域网和私有地址直连 |
| 🔒 国内服务 | 手动选择 | `DIRECT` | 国内站点和 `GEOIP CN` 默认直连 |
| 🌍 海外网站 | 手动选择 | 🚀 节点选择 | 通用海外站点分流 |
| 🐟 漏网之鱼 | 手动选择 | 🚀 节点选择 | 未命中任何规则时的兜底策略 |
| 🇭🇰 香港节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配香港节点；该组被使用时每 4 小时测速 |
| 🇹🇼 台湾节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配台湾节点；该组被使用时每 4 小时测速 |
| 🇯🇵 日本节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配日本节点；该组被使用时每 4 小时测速 |
| 🇸🇬 新加坡节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配新加坡节点；该组被使用时每 4 小时测速 |
| 🇬🇧 英国节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配英国节点；该组被使用时每 4 小时测速 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配澳大利亚节点；该组被使用时每 4 小时测速 |
| 🇺🇸 美国节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配美国节点；该组被使用时每 4 小时测速 |
| 🌐 其他节点 | 自动测速 | 最低延迟节点 | 匹配不属于以上地区的节点；该组被使用时每 4 小时测速 |

## 分流规则

规则从上到下匹配，命中后停止。本地与 LAN 规则、TCP 5223 的 APNs 规则和少量国内直连例外在广告规则之前；其余广告规则先于业务分类。非 Google AI 走 `🤖 AI 服务`；Gemini、AI Studio、NotebookLM 等 Google AI 域名走 `Google.list` 对应的 `🔍 谷歌服务`。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🏠 本地域名 / 反向 DNS | DIRECT |
| 2 | 🏠 局域网规则集 | DIRECT |
| 3 |  Apple推送（TCP 5223） | DIRECT |
| 4 | 🔒 高频国内直连例外 | DIRECT |
| 5 | 🛑 广告拦截 | REJECT |
| 6 | 🔒 国内 IP / 微信资源例外 | DIRECT |
| 7 |  Apple推送域名 | DIRECT |
| 8 |  Apple服务 | DIRECT |
| 9 | 🤖 AI 服务（ChatGPT、Claude、Copilot、Grok、OpenRouter、Perplexity 等） | 节点选择 |
| 10 | 📹 油管视频 | 节点选择 |
| 11 | 🔍 谷歌服务（Google 搜索、Play、Gemini、AI Studio、NotebookLM 等） | 节点选择 |
| 12 | 📲 电报消息 | 节点选择 |
| 13 | 🐱 代码托管（GitHub、GitLab、Atlassian） | 节点选择 |
| 14 | Ⓜ️ 微软服务 | 节点选择 |
| 15 | 🔒 国内服务 | DIRECT |
| 16 | 🌍 海外网站 | 节点选择 |
| 17 | GEOIP CN | DIRECT |
| 18 | 🐟 漏网之鱼（兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 主要规则集
- 本仓库自维护 `AI.list` — 非 Google AI 服务补充规则
- 本仓库自维护 `Google.list` — Google 通用服务和 Google AI 补充规则
- 本仓库自维护 `ApplePush.list` — Apple Push Notification service 补充规则

## 其他特性

- 常驻连接：Shadowrocket → 设置 → 按需求连接 → 开启“始终开启”，并关闭“睡眠时断开”，让 iOS 在断开或重启后自动恢复 VPN 隧道
- DNS：保留 DNSPod + AliDNS 两个 DoH 上游，系统 DNS 回退；避免额外并发查询两个明文 DNS 地址
- Domain Set：补齐 `AdvertisingLite`、Apple、China、Global 拆分出的完整域名集；使用 `China` 而不是体量更大的 `ChinaMax` 域名集，并保留 `GEOIP CN` 兜底
- 国内服务例外：豆包、DeepSeek、`xet.tech`、腾讯 IM 和常用微信资源域名在广告规则之前显式直连，减少这些常见请求的匹配路径
- `skip-proxy` 中的地址交由 TUN 接口处理，不等于强制直连；若已启用 TUN 模式，该列表可能被忽略，Apple 域名仍由规则组决定策略
- DNS / 局域网兼容：反向 DNS、`.local`、mDNS 查询交给系统处理，并为微信相关域名返回真实 IP
- DNS 劫持：拦截常见公共 DNS（包括 `8.8.8.8`、`1.1.1.1`、`223.5.5.5`、`119.29.29.29`），防止硬编码 DNS 绕过规则
- QUIC 屏蔽：对代理连接屏蔽 UDP/443，减少部分网络环境下的海外连接问题
- 广告过滤：使用 `AdvertisingLite`，相较完整版规则覆盖更保守、误杀风险较低
- Google 分流：使用本仓库 `Google.list`，把 Gemini、AI Studio、NotebookLM 等 Google AI 服务归到 `🔍 谷歌服务`
- Apple 分流：Apple 服务默认直连；APNs 域名和 TCP 5223 流量归入独立 ` Apple推送` 组，默认 DIRECT
- 国内分流：使用 `China` 域名规则 + `GEOIP CN`，减少大型 `ChinaMax` 规则集的负担
- 默认不启用 MITM / URL Rewrite，减少证书、兼容性和耗电负担

## 广告拦截说明

- 主配置加载 `AdvertisingLite.list` 和 `AdvertisingLite_Domain.list`。完整域名集覆盖更全，但相较只加载普通规则文件会增加规则索引内存；不启用 MITM / URL Rewrite，避免额外的 TLS 解密开销。
- 广告规则先于 Apple、AI、国内和海外分类，但少量本地及高频国内显式直连规则在其前；如果某个广告域名也在 Google、YouTube、国内或海外规则里，只有当它未被广告集收录时，才会继续落到后面的业务分类。
- 当前 `Google.list` 是完整 Google 服务列表，里面包含 `doubleclick.net`、`googleadservices.com`、`googlesyndication.com`、`googletagmanager.com`、`admob.com`、`2mdn.net` 等 Google 广告或统计相关域名。如果 `AdvertisingLite` 没有先拦住这些域名，它们会被归到 `🔍 谷歌服务`，看起来就像广告没有进入 `🛑 广告拦截`。
- 很多 App 广告不是独立广告域名，而是混在主业务接口里返回。例如 `X` 信息流广告通常在 GraphQL 时间线响应里，`YouTube` 贴片广告经常走 `youtubei.googleapis.com`、`googlevideo.com` 或主站接口。单纯按域名 `REJECT` 会误伤主业务，所以主配置默认不硬拦。
- HTTPS 场景下，如果没有启用 MITM，规则通常只能稳定识别域名或 SNI，不能可靠读取 URL 路径和响应 JSON。需要靠 URL 路径、请求参数或响应体判断的广告，必须用可选模块、Rewrite 或脚本处理。
- 如果 App 使用自带 DoH、硬编码 IP、同域名 CDN、预加载缓存，或者广告素材已经在开启代理前缓存到本地，域名分流也可能看不到这次广告请求。
- 这类广告要进一步处理，往往要启用 `MITM` + `URL Rewrite` 或脚本。这样会更耗电，也更容易引入证书、兼容性和误杀问题。
- 仓库额外提供了可选模块 [modules/YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule)，适合只想增强 `YouTube` 去广告的人按需导入。
- 仓库额外提供了可选模块 [modules/XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule)，会对 `X/Twitter` GraphQL 时间线响应做 JSON 裁剪，尽量去掉带 `promotedMetadata` 或 `promoted` 标记的条目。
- `X` 模块比单纯拦域名更有效，但仍然不是绝对稳定。`X` 经常改接口结构，所以以后可能还要继续调。

## 广告排查建议

- 确认 `🛑 广告拦截` 策略组仍然选中 `REJECT`，不要被手动切到 `DIRECT`。
- 确认 `AdvertisingLite` 远程规则已经成功下载和刷新；如果 GitHub Raw 访问失败、规则缓存过旧或导入配置后还没完成规则更新，广告组存在但不会命中对应域名。
- 在 Shadowrocket 的最近请求或连接日志里点开广告请求，先看实际命中的策略组。如果命中 `🔍 谷歌服务`、`📹 油管视频`、`🌍 海外网站` 或 `🐟 漏网之鱼`，说明它没有被 `AdvertisingLite` 收录。
- 如果广告域名明确可疑，可以把它补到一个自维护广告规则里，并放在所有业务规则之前；不要直接拦整个 `googlevideo.com`、`youtubei.googleapis.com`、`x.com` 这类主业务域名。
- 如果广告来自 `X` 或 `YouTube` 官方 App，优先考虑导入仓库里的可选模块，并在 Shadowrocket 中安装和信任 CA 证书。
- 更新配置后建议刷新远程规则、重启 Shadowrocket 连接，并清理相关 App 缓存再观察，否则旧规则缓存和 App 预加载素材会干扰判断。

## 注意事项

- 地区分组通过节点名称关键词自动匹配，已补充 `新加坡 / 英国 / 澳大利亚` 分组，并尽量减少 `US / AU`、`流量提示` 这类误匹配
- `🚀 节点选择` 现在直接支持 `PROXY`，也就是跟随 Home 页当前节点；如果切到某地区组，在该组被使用时按 4 小时周期测速并选择最低延迟节点
- AI 服务默认跟随 `🚀 节点选择`，需要固定美国出口时可在策略组内切换
- `AI.list` 已移除 Google AI、Apple 域名、普通 `www.bing.com` 搜索规则以及宽泛的 Claude/Anthropic 关键词；Copilot 的 `sydney.bing.com` 仍走 AI 组，普通 Bing 域名由 Microsoft 规则接管
- 如果你的运营商或机场对 IPv6 支持较差，可把 `ipv6 = true` 改回 `false`
- 如需自定义 `google.cn` 跳转或 HTTPS 解密，再单独添加 Rewrite / MITM 即可
- 如果你启用可选 `YouTube` 模块，需要在 Shadowrocket 中安装并信任 CA 证书，否则 MITM 规则不会完整生效
- 如果你启用可选 `X` 模块，也需要在 Shadowrocket 中安装并信任 CA 证书；它主要针对 `X/Twitter` 时间线广告，不保证把所有推荐内容都移除

## 省电取舍

- DNS：Shadowrocket 对 `dns-server` 中配置的两个 DoH 并发查询并使用先返回结果；`fallback-dns-server = system` 是有效的系统 DNS 回退。没有证据表明每个 DoH 请求都会新建 TLS 连接或当前配置必然发生 bootstrap 死锁，弱网下仍应实测解析时延。
- 地区测速组在流量命中该组后按 4 小时周期重测；Shadowrocket 手册描述的是组命中后使用最近测试结果并按 interval 启动下一轮，没有证据表明每次 Wi-Fi/蜂窝切换都会强制同时测速全部 8 组。选择首页 `PROXY` 不会走这些地区 url-test 组。
- iOS 未公开一个适用于所有设备/系统版本的 NetworkExtension 固定 Jetsam 内存上限；规则条数不能直接推导进程必被杀。应以设备 Jetsam 日志和实际内存数据判断，保留 Domain Set 也会占用内存。
- `Global_Domain.list` 的默认动作虽然与当前 `FINAL` 都指向节点选择，但它允许用户单独把“海外网站”切到 DIRECT/REJECT，并分类海外规则命中；删除后会改变此自定义能力，故保留。
- `ChinaMax_Domain.list` 含约 11 万条域名；当前改用上游 `China_Domain.list`（约 3,700 条）并保留 `GEOIP CN`，同时减少约 12,500 条 `ChinaMax.list` IP 规则。代价是国内 IP 例外更依赖 GeoIP；若日志显示国内地址误走代理，可补精确规则或恢复 ChinaMax IP 规则。
- `AdvertisingLite_Domain.list` 补齐 Lite 规则域名覆盖，但会增加规则索引内存；当前上游更新时间为 2025-12-08。内存压力优先于广告覆盖时，可移除该 Domain Set 行，只保留普通 `AdvertisingLite.list`。完整 `Advertising` 约 291,700 条、更新至 2026-10-20，覆盖更新但规则索引显著更大；按本配置的低功耗目标继续使用 Lite，若更重视新规则覆盖再考虑切换。
- `China_Domain.list` 与当前 `AdvertisingLite_Domain.list` 存在相同及父子域名重叠；因此整个国内规则集必须留在广告规则之后，否则部分广告域名会改为直连。高频直连例外当前未被广告域名或关键词规则覆盖；`qlogo.cn` 命中 3 个广告子域，仍留在广告规则之后。规则集会远程更新，未来有重叠变化时应重新核对优先级。
- ApplePush 按 APNs 域名和 TCP 5223 端口分流，不把整个 `17.0.0.0/8` 强制直连；Apple 允许 APNs 经代理或直连，该网段还承载其他 Apple 服务。TCP 443 是 APNs 激活/5223 不可达时的回退端口，无法仅按端口区分所有 443 请求。
- `shortconn.im.qcloud.com` 曾被上游显式直连，后续规则集中它可能被 `Global_Domain` 匹配；当前继续显式放在国内策略，避免腾讯 IM 连接绕行代理。
- 不建议直接采用上游默认代理 Apple Push、禁用 IPv6、Cloudflare/Google DNS-over-Proxy 或全局 WebRTC 拦截；这些会改变推送或网络兼容行为，并非通用省电优化。
- 关闭 Shadowrocket 的后台刷新可减少配置和订阅后台更新，但不等于关闭已启用的 VPN 隧道。待机功耗仍取决于节点协议、服务端心跳和应用自身的后台网络请求。

## License

MIT
