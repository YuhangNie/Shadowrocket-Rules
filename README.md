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
| 🇭🇰 香港节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配香港节点，每 1 小时自动更新一次延迟 |
| 🇹🇼 台湾节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配台湾节点，每 1 小时自动更新一次延迟 |
| 🇯🇵 日本节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配日本节点，每 1 小时自动更新一次延迟 |
| 🇸🇬 新加坡节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配新加坡节点，每 1 小时自动更新一次延迟 |
| 🇬🇧 英国节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配英国节点，每 1 小时自动更新一次延迟 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配澳大利亚节点，每 1 小时自动更新一次延迟 |
| 🇺🇸 美国节点 | 自动测速 | 最低延迟节点 | 按节点名关键词匹配美国节点，每 1 小时自动更新一次延迟 |
| 🌐 其他节点 | 自动测速 | 最低延迟节点 | 匹配不属于以上地区的节点，每 1 小时自动更新一次延迟 |
| 🛑 广告拦截 | 手动选择 | `REJECT` | 命中广告规则后拒绝请求；如果手动切成 `DIRECT`，广告规则会放行 |
| 🤖 AI 服务 | 手动选择 | 🇺🇸 美国节点 | ChatGPT、Claude、Copilot、Grok、OpenRouter、Perplexity 等非 Google AI 服务 |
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

## 分流规则

规则从上到下依次匹配。广告规则排在最前面，命中后会进入 `🛑 广告拦截`；非 Google 的 AI 服务走 `🤖 AI 服务`；Gemini、AI Studio、NotebookLM 等 Google AI 域名已经归入本仓库的 `Google.list`，因此走 `🔍 谷歌服务`。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🛑 广告拦截 | REJECT |
| 2 | 🏠 私有网络 / 局域网 | DIRECT |
| 3 |  Apple服务 | DIRECT |
| 4 |  Apple推送 | DIRECT |
| 5 | 🤖 AI 服务（ChatGPT、Claude、Copilot、Grok、OpenRouter、Perplexity 等） | 美国节点 |
| 6 | 📹 油管视频 | 节点选择 |
| 7 | 🔍 谷歌服务（Google 搜索、Play、Gemini、AI Studio、NotebookLM 等） | 节点选择 |
| 8 | 📲 电报消息 | 节点选择 |
| 9 | 🐱 代码托管（GitHub、GitLab、Atlassian） | 节点选择 |
| 10 | Ⓜ️ 微软服务 | 节点选择 |
| 11 | 🔒 国内服务 | DIRECT |
| 12 | 🌍 海外网站 | 节点选择 |
| 13 | GEOIP CN | DIRECT |
| 14 | 🐟 漏网之鱼（兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 主要规则集
- 本仓库自维护 `AI.list` — 非 Google AI 服务补充规则
- 本仓库自维护 `Google.list` — Google 通用服务和 Google AI 补充规则
- 本仓库自维护 `ApplePush.list` — Apple Push Notification service 补充规则

## 其他特性

- DNS：DoH（DNSPod + AliDNS）+ 系统 DNS 回退，直连流量优先使用系统 DNS
- DNS 劫持：拦截 `8.8.8.8` / `8.8.4.4` / `1.1.1.1` / `1.0.0.1`，防止硬编码 DNS 绕过规则
- QUIC 屏蔽：对代理连接屏蔽 UDP/443，减少海外服务的连通性问题
- 广告过滤：改用 `AdvertisingLite`，更适合常驻开启，误杀和耗电更低
- Google 分流：使用本仓库 `Google.list`，把 Gemini、AI Studio、NotebookLM 等 Google AI 服务归到 `🔍 谷歌服务`
- Apple 分流：Apple 主服务默认直连，APNs 推送域名单独放到 ` Apple推送`
- 国内分流：使用 `ChinaMax` + `GEOIP CN` 提高国内站点直连命中率
- 默认不启用 MITM / URL Rewrite，减少证书、兼容性和耗电负担

## 广告拦截说明

- 主配置默认使用 `AdvertisingLite`，这是偏省电、低误杀的常驻方案。它主要靠域名规则拦截，适合长期打开，但覆盖面不会像激进广告规则那样大。
- 广告规则已经排在 `[Rule]` 最前面，所以常规情况下不是“被后面的规则抢先匹配”。如果某个广告域名也在 Google、YouTube、国内或海外规则里，只有当它没有被 `AdvertisingLite` 收录时，才会继续落到后面的业务分类。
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
- `🚀 节点选择` 现在直接支持 `PROXY`，也就是跟随 Home 页当前节点；如果切到地区组，则会在该地区内自动选延迟最低节点，并按 1 小时周期刷新测速结果
- AI 服务默认走美国节点，谷歌服务默认跟随 `🚀 节点选择`，可在 App 内手动切换
- `AI.list` 已移除 Google AI 和苹果域名，避免 Google AI 规则与 Google 主规则分裂，也避免 App Store、iCloud、系统服务误走 AI 节点
- 如果你的运营商或机场对 IPv6 支持较差，可把 `ipv6 = true` 改回 `false`
- 如需自定义 `google.cn` 跳转或 HTTPS 解密，再单独添加 Rewrite / MITM 即可
- 如果你启用可选 `YouTube` 模块，需要在 Shadowrocket 中安装并信任 CA 证书，否则 MITM 规则不会完整生效
- 如果你启用可选 `X` 模块，也需要在 Shadowrocket 中安装并信任 CA 证书；它主要针对 `X/Twitter` 时间线广告，不保证把所有推荐内容都移除

## License

MIT
