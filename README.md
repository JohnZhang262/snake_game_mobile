# 🐍 贪吃蛇 - 移动版

一个专为移动端优化的贪吃蛇游戏，支持触摸滑动和虚拟按键控制。

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎮 在线试玩

👉 **[点击开始游戏](https://yourusername.github.io/snake_game_mobile/)**

在手机上访问体验最佳！

## ✨ 特性

| 功能 | 说明 |
|------|------|
| 📱 **触摸滑动** | 在屏幕上滑动即可控制蛇的移动方向 |
| 🎮 **虚拟按键** | 大屏幕方向键，操作更精准 |
| ⚡ **加速模式** | 按住加速按钮让蛇移动更快（获得更高分数）|
| ❤️ **生命系统** | 3条生命，失误后可继续游戏 |
| 📊 **等级系统** | 每50分升一级，速度逐渐加快 |
| 📳 **振动反馈** | 操作时手机振动（可关闭）|
| ⚙️ **自定义设置** | 可调节滑动灵敏度、开关按键显示 |

## 🚀 本地运行

```bash
# 克隆项目
git clone https://github.com/yourusername/snake_game_mobile.git

# 进入目录
cd snake_game_mobile

# 用浏览器打开
open index.html
```

## 📦 部署到 GitHub Pages

### 方法一：通过 GitHub 网页界面

1. Fork 或创建新仓库
2. 上传项目文件到仓库
3. 进入 **Settings** → **Pages**
4. Source 选择 **Deploy from a branch**
5. Branch 选择 **main** 或 **master**，文件夹选择 **/(root)**
6. 点击 **Save**
7. 等待几分钟后，访问 `https://yourusername.github.io/snake_game_mobile/`

### 方法二：通过命令行

```bash
# 初始化 git 仓库
git init

# 添加文件
git add .

# 提交
git commit -m "Initial commit"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/yourusername/snake_game_mobile.git

# 推送
git branch -M main
git push -u origin main

# 启用 GitHub Pages
git checkout -b gh-pages
git push origin gh-pages
```

## 📁 项目结构

```
snake_game_mobile/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── game.js         # 游戏逻辑
├── assets/             # 资源文件夹
│   ├── images/         # 图片资源
│   └── audio/          # 音效资源
└── README.md           # 项目说明
```

## 🕹️ 操作说明

| 操作 | 方式 |
|------|------|
| 移动 | 点击方向键 ▲▼◀▶ |
| 移动 | 在屏幕上滑动 |
| 加速 | 按住 ⚡ 按钮 |
| 暂停 | 点击 ⏸ 按钮 |

## 🛠️ 技术栈

- **HTML5 Canvas** - 游戏渲染
- **CSS3** - 响应式布局和动画
- **原生 JavaScript** - 游戏逻辑
- **Web Vibration API** - 振动反馈

## 📱 支持的浏览器

- ✅ Safari (iOS)
- ✅ Chrome (Android)
- ✅ Firefox
- ✅ Edge
- ✅ 微信内置浏览器

## 🔧 自定义配置

在 `js/game.js` 中可以修改：

```javascript
// 游戏速度（毫秒，越小越快）
const gameSpeed = 150;

// 网格大小
const gridSize = 20;

// 升级所需分数
const levelUpScore = 50;
```

## 📝 待办事项

- [ ] 添加音效
- [ ] 本地存储最高分
- [ ] 多种游戏模式
- [ ] 在线排行榜
- [ ] PWA 离线支持

## 📄 开源协议

[MIT License](LICENSE)

## 🙏 致谢

- 图标：[Emoji](https://emojipedia.org/)
- 灵感：经典贪吃蛇游戏

---

**Enjoy the game! 🎮**
