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

| 策略组 | 类型 | 说明 |
|--------|------|------|
| 🚀 节点选择 | 手动选择 | Home 页主策略，可选手动全节点组、地区组或直连 |
| 🖐 手动选择 | 手动选择 | 展示全部可用节点，并排除剩余流量、到期提醒等说明项 |
| 🇭🇰 香港节点 | 自动测速 | 按节点名关键词匹配香港节点，每 1 小时自动更新一次延迟 |
| 🇹🇼 台湾节点 | 自动测速 | 按节点名关键词匹配台湾节点，每 1 小时自动更新一次延迟 |
| 🇯🇵 日本节点 | 自动测速 | 按节点名关键词匹配日本节点，每 1 小时自动更新一次延迟 |
| 🇸🇬 新加坡节点 | 自动测速 | 按节点名关键词匹配新加坡节点，每 1 小时自动更新一次延迟 |
| 🇬🇧 英国节点 | 自动测速 | 按节点名关键词匹配英国节点，每 1 小时自动更新一次延迟 |
| 🇦🇺 澳大利亚节点 | 自动测速 | 按节点名关键词匹配澳大利亚节点，每 1 小时自动更新一次延迟 |
| 🇺🇸 美国节点 | 自动测速 | 按节点名关键词匹配美国节点，每 1 小时自动更新一次延迟 |
| 🌐 其他节点 | 自动测速 | 匹配不属于以上地区的节点，每 1 小时自动更新一次延迟 |
| 🤖 AI 服务 | 手动选择 | 默认美国节点，Gemini / ChatGPT / Claude 等优先走这里 |
| 🔍 谷歌服务 | 手动选择 | 默认跟随节点选择，也可手动切到日本或美国节点 |
|  苹果服务 | 手动选择 | 默认直连，尽量保证 App Store / iCloud / 系统服务稳定 |
| 🌍 海外网站 | 手动选择 | 通用海外站点分流 |
| 🐟 漏网之鱼 | 手动选择 | 默认仍走代理，保证未命中的海外站点可访问 |

## 分流规则

规则从上到下依次匹配，**AI 服务优先级高于谷歌服务**，因此 Gemini、AI Studio 等会优先走 `🤖 AI 服务`。

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🛑 广告拦截 | REJECT |
| 2 | 🏠 私有网络 / 局域网 | DIRECT |
| 3 |  苹果服务 | DIRECT |
| 4 | 🤖 AI 服务（ChatGPT、Claude、Gemini、Copilot 等） | 美国节点 |
| 5 | 📹 油管视频 | 节点选择 |
| 6 | 🔍 谷歌服务（Google 搜索、Play 服务等） | 节点选择 |
| 7 | 📲 电报消息 | 节点选择 |
| 8 | 🐱 代码托管（GitHub、GitLab、Atlassian） | 节点选择 |
| 9 | Ⓜ️ 微软服务 | 节点选择 |
| 10 | 🔒 国内服务 | DIRECT |
| 11 | 🌍 海外网站 | 节点选择 |
| 12 | GEOIP CN | DIRECT |
| 13 | 🐟 漏网之鱼（兜底） | 节点选择 |

## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 主要规则集
- 本仓库自维护 `AI.list` — AI 服务补充规则

## 其他特性

- DNS：DoH（DNSPod + AliDNS）+ 系统 DNS 回退，直连流量优先使用系统 DNS
- DNS 劫持：拦截 `8.8.8.8` / `8.8.4.4` / `1.1.1.1` / `1.0.0.1`，防止硬编码 DNS 绕过规则
- QUIC 屏蔽：对代理连接屏蔽 UDP/443，减少海外服务的连通性问题
- 广告过滤：改用 `AdvertisingLite`，更适合常驻开启，误杀和耗电更低
- 国内分流：使用 `ChinaMax` + `GEOIP CN` 提高国内站点直连命中率
- 默认不启用 MITM / URL Rewrite，减少证书、兼容性和耗电负担

## 广告拦截说明

- 主配置默认使用 `AdvertisingLite`，这是偏省电、低误杀的常驻方案。
- 它对网页广告、第三方广告域名、很多 App 开屏广告和追踪请求有效，但并不等于“所有广告都能干净拦掉”。
- `X` 官方 App 信息流广告、`YouTube` 官方 App 视频贴片和部分信息流广告，通常不是独立广告域名，单靠规则集不够稳定。
- 这类广告要进一步处理，往往要启用 `MITM` + `URL Rewrite` 或脚本。这样会更耗电，也更容易引入兼容性问题。
- 仓库额外提供了可选模块 [modules/YouTubeAds.Optional.sgmodule](./modules/YouTubeAds.Optional.sgmodule)，适合只想增强 `YouTube` 去广告的人按需导入。
- 仓库额外提供了可选模块 [modules/XAds.Optional.sgmodule](./modules/XAds.Optional.sgmodule)，会对 `X/Twitter` GraphQL 时间线响应做 JSON 裁剪，尽量去掉带 `promotedMetadata` 或 `promoted` 标记的条目。
- `X` 模块比单纯拦域名更有效，但仍然不是绝对稳定。`X` 经常改接口结构，所以以后可能还要继续调。

## 注意事项

- 地区分组通过节点名称关键词自动匹配，已补充 `新加坡 / 英国 / 澳大利亚` 分组，并尽量减少 `US / AU`、`流量提示` 这类误匹配
- `🚀 节点选择` 是 Home 页主入口，其中 `🖐 手动选择` 为全节点手动组，地区组会在各自范围内自动选延迟最低节点，并按 1 小时周期刷新测速结果
- AI 服务默认走美国节点，谷歌服务默认跟随 `🚀 节点选择`，可在 App 内手动切换
- `AI.list` 已移除苹果域名，避免 App Store、iCloud、系统服务误走 AI 节点
- 如果你的运营商或机场对 IPv6 支持较差，可把 `ipv6 = true` 改回 `false`
- 如需自定义 `google.cn` 跳转或 HTTPS 解密，再单独添加 Rewrite / MITM 即可
- 如果你启用可选 `YouTube` 模块，需要在 Shadowrocket 中安装并信任 CA 证书，否则 MITM 规则不会完整生效
- 如果你启用可选 `X` 模块，也需要在 Shadowrocket 中安装并信任 CA 证书；它主要针对 `X/Twitter` 时间线广告，不保证把所有推荐内容都移除

## License

MIT
