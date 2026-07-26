# Wiseum (话展) — A Walkable 3D Quote Gallery

> Every quote deserves a slow walk.

**Wiseum** is a first-person 3D virtual exhibition built with [Three.js](https://threejs.org/). Quotes hang as framed artworks in endlessly generated exhibition halls. Visitors can wander freely, pause to read, and interact with every "quote frame". You can also publish your own quotes and grow a small gallery of your own. My hope is that, in this fragmented age, people can slow down the pace at which they consume content — walking, thinking, and savoring along the way, as if visiting an exhibition.

No backend required. Everything runs in the browser, with all user data stored in `localStorage`.

## ✨ Features

- **First-person 3D gallery** — procedurally generated exhibition halls, corridors, columns and lighting; the floor plan grows with the number of quotes
- **Walk & look around** — `WASD` to move, arrow keys or mouse drag to rotate the view, `Shift` to run
- **Mobile-friendly** — a virtual joystick appears automatically on touch devices, so you can stroll on your phone
- **Quote interactions** — like ♥, favorite ★, and comment ✎ on any framed quote when you get close
- **Publish your own** — post a quote (max 68 chars) and it is hung in the public gallery instantly, with the camera auto-navigating to your new frame
- **Personal spaces** — dedicated mini-galleries for *My Favorites* and *My Published* quotes
- **Mini-map** — a collapsible local map showing viewed / unviewed frames around you
- **Invite-code login** — lightweight mock login; each invite code gets its own persistent state (viewed, liked, favorites, comments, last position)

## 🚀 Quick Start

This is a fully static site — any static file server works.

```bash
# Option 1: npm script (uses Python's built-in server)
npm run dev

# Option 2: directly
python3 -m http.server 5173 --bind 127.0.0.1
```

Then open **http://127.0.0.1:5173** in your browser.

> Three.js is loaded via CDN import map (`esm.sh`), so an internet connection is needed on first load. No build step, no bundler.

## 🎮 Controls

| Input | Action |
|---|---|
| `W` `A` `S` `D` | Move |
| Arrow keys / mouse drag | Rotate view |
| `Shift` | Run |
| Virtual joystick (touch devices) | Move |
| Walk close to a frame | Open the interaction panel |

## 📦 Deployment

A sample nginx config and deploy script are provided in [`deploy/`](deploy/):

```bash
WISEUM_SERVER=<your-server-ip> bash deploy/deploy-wiseum.sh
```

Optional environment variables: `WISEUM_SSH_USER` (default `root`), `WISEUM_DOMAIN` (default `wiseum.top`). The script uploads the site to `/var/www/wiseum`, installs the nginx config, and reloads nginx.

## 🗂 Project Structure

```
.
├── index.html            # The entire app (markup + styles + logic, self-contained)
├── src/                  # Earlier modular split of the same code (not referenced by index.html)
│   ├── main.js
│   └── styles.css
├── deploy/
│   ├── deploy-wiseum.sh  # One-command deploy script (scp + ssh + nginx)
│   └── wiseum.nginx.conf # Sample nginx server block
└── package.json
```

## 🛠 Tech Stack

- [Three.js](https://threejs.org/) — 3D rendering (via CDN import map)
- Vanilla JavaScript (ES Modules) — no framework, no build step
- Canvas 2D — quote textures & mini-map
- `localStorage` — all persistence

## 📄 License

MIT

---

<br>

# 话展 (Wiseum) — 可漫步的 3D 金句展览馆

> 每一句话，都值得深思。

**话展** 是一个基于 [Three.js](https://threejs.org/) 的第一人称 3D 虚拟展览馆。金句以画框的形式挂在可以无限生成的展厅中，用户可以在展馆里自由行走、驻足品读，并与每一个"话框"互动。用户也可以发表属于自己的金句，生成自己的小型展览馆。我希望，在这个碎片化的时代，人们消费内容的速度可以慢下来，像看展一样边走边思考、边品味。

无需后端，一切都在浏览器中运行，用户数据保存在 `localStorage`。

## ✨ 功能特性

- **第一人称 3D 展馆** —— 程序化生成的展厅、连廊、立柱与灯光，展馆布局随金句数量自动生长
- **自由行走与环视** —— `WASD` 移动，方向键或鼠标拖动转向，`Shift` 加速奔跑
- **移动端适配** —— 触屏设备自动显示虚拟摇杆，手机上也能轻松漫步
- **话框互动** —— 走近任意画框即可点赞 ♥、收藏 ★、评价 ✎
- **发表金句** —— 发表一句不超过 68 字的金句，即刻挂入公共展厅，镜头自动定位到新画框
- **个人展区** —— 独立的"我的收藏"与"我的发表"迷你展馆
- **小地图** —— 可折叠的局部地图，标记周围已看/未看的画框
- **邀请码登录** —— 轻量模拟登录，每个邀请码拥有独立的持久化状态（浏览记录、点赞、收藏、评论、上次位置）

## 🚀 快速开始

纯静态站点，任何静态文件服务器均可运行。

```bash
# 方式一：npm 脚本（使用 Python 内置服务器）
npm run dev

# 方式二：直接启动
python3 -m http.server 5173 --bind 127.0.0.1
```

浏览器打开 **http://127.0.0.1:5173** 即可。

> Three.js 通过 CDN import map（`esm.sh`）加载，首次访问需要联网。无构建步骤、无打包工具。

## 🎮 操作方式

| 输入 | 动作 |
|---|---|
| `W` `A` `S` `D` | 移动 |
| 方向键 / 鼠标拖动 | 转向 |
| `Shift` | 奔跑 |
| 虚拟摇杆（触屏设备） | 移动 |
| 走近画框 | 打开互动面板 |

## 📦 部署

[`deploy/`](deploy/) 目录提供了 nginx 配置示例和一键部署脚本：

```bash
WISEUM_SERVER=<你的服务器IP> bash deploy/deploy-wiseum.sh
```

可选环境变量：`WISEUM_SSH_USER`（默认 `root`）、`WISEUM_DOMAIN`（默认 `wiseum.top`）。脚本会将站点上传至 `/var/www/wiseum`，安装 nginx 配置并重载 nginx。

## 🗂 项目结构

```
.
├── index.html            # 完整应用（页面 + 样式 + 逻辑，单文件自包含）
├── src/                  # 同一套代码的早期模块化拆分（index.html 未引用）
│   ├── main.js
│   └── styles.css
├── deploy/
│   ├── deploy-wiseum.sh  # 一键部署脚本（scp + ssh + nginx）
│   └── wiseum.nginx.conf # nginx server 配置示例
└── package.json
```

## 🛠 技术栈

- [Three.js](https://threejs.org/) —— 3D 渲染（CDN import map 引入）
- 原生 JavaScript（ES Modules）—— 无框架、无构建
- Canvas 2D —— 金句贴图与小地图绘制
- `localStorage` —— 全部数据持久化

## 📄 开源协议

MIT

