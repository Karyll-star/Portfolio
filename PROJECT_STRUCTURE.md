# Portfolio (`me.karyll.fun`) 项目结构与 Git 分支规范

> 最后更新：2026-12-30  
> 线上地址：[https://me.karyll.fun/](https://me.karyll.fun/)  
> 仓库地址：[https://github.com/Karyll-star/Portfolio](https://github.com/Karyll-star/Portfolio)  
> 托管平台：Cloudflare Pages（`portfolio-9r2.pages.dev`）｜图床：`https://img.karyll.fun/`

---

## 一、Git 分支架构与双端部署规范

本项目采用**生产端 + 开发预览端**双分支协作模型（单仓库结构，无 submodule / 嵌套子仓库）。

### 1. 分支与标签角色

| 分支 / 标签 | 环境角色 | Cloudflare Pages 映射 | 说明 |
| :--- | :--- | :--- | :--- |
| `main` | **生产端（Production）** | Production（`https://me.karyll.fun/`） | GitHub 默认分支 & 真实线上分支；实行「手动确认制」，仅在 Preview 验收并经站主确认后由 `feat/portfolio-v2` 常规 merge 合入，严禁直接 force-push |
| `feat/portfolio-v2` | **开发 / 预览端（Preview）** | Preview（`*.portfolio-9r2.pages.dev`） | 双机（`karyll-x` / `karyll-z`）日常开发、补图、文案与交互调优的唯一活跃工作分支 |
| `archive/legacy-v1` *(Tag)* | **旧版归档快照** | — | 永久归档已删除的旧分支 `feat/portfolio-yourname`（`df2ae9c`，含 2026-12-29 首屏性能优化提交），便于随时只读回溯 |

### 2. 分支流转拓扑

```mermaid
flowchart LR
    Base["9ae9dfb (2025-11-19 分叉点)"] --> Archive["Tag: archive/legacy-v1 (df2ae9c)<br/>旧版只读归档"]
    Base --> Main["main<br/>Cloudflare Pages Production<br/>https://me.karyll.fun/"]
    DevLocal["本地主仓 feat/portfolio-v2<br/>C:/Users/karyl/Documents/web/Portfolio"] -->|git push| DevRemote["origin/feat/portfolio-v2<br/>Cloudflare Pages Preview"]
    DevRemote -.Preview 验收确认后 merge.-> Main
```

### 3. 日常开发与上线流程

1. **拉取最新开发分支**（双机开发前必做）：
   ```powershell
   git checkout feat/portfolio-v2
   git pull --rebase origin feat/portfolio-v2
   ```
2. **本地开发与语法校验**：
   - 修改 `css/projects.css`、`css/index.css`、`js/projects-data.js`、`js/projects-render.js` 或 `js/effect.js` 后，**必须同步递增 `index.html` 中对应的 `?v=YYYYMMDDx` 查询参数**，防止移动端命中旧缓存。
   - 推送前执行 `node --check js/projects-data.js && node --check js/projects-render.js`。
3. **推送预览端（Preview）**：
   ```powershell
   git push origin feat/portfolio-v2
   ```
   推送后在 Cloudflare Pages 自动生成的 Preview URL 验证桌面端与移动端效果。
4. **手动确认后发布生产端（Production）**：
   ```powershell
   git checkout main
   git pull origin main
   git merge --no-ff feat/portfolio-v2
   git push origin main
   git checkout feat/portfolio-v2
   ```
   发布后核验 `https://me.karyll.fun/` 返回 HTTP 200 且已加载最新资源版本号。
5. **多 Worktree 约定**：
   - 主工作区位于 `C:\Users\karyl\Documents\web\Portfolio`（承载真实 `.git` 目录，日常停留于 `feat/portfolio-v2`）。
   - 如使用 Orca 等工具创建附加 Worktree（如 `简历网站-项目整理`），需确保其基线对齐 `origin/main`（而非旧版 `feat/portfolio-yourname`），且不要与主工作区同时检出同一分支。

---

## 二、仓库目录结构与文件职责

纯静态零构建前端工程（HTML5 + CSS3 + 原生 ES JavaScript），大体积项目封面、图集与演示视频统一托管于 Cloudflare 图床 `https://img.karyll.fun/`，不提交进 Git 仓库。

```text
Portfolio/
├── index.html                    # 唯一入口页（首屏、五层作品/实习/荣誉板块、站内弹窗、资源 ?v= 缓存控制）
├── favicon.ico                   # 站点图标
├── package.json                  # 本地静态预览脚本（npm start）与基础配置
├── package-lock.json
├── README.md                     # 项目简介
├── PROJECT_STRUCTURE.md          # 本文件：项目目录结构与 Git 双端分支规范
├── .gitignore                    # 忽略规则（node_modules 等）
├── .gitattributes                # 换行符与文本属性规范
├── assets/                       # 静态轻量资产
│   ├── walking_dog.json          # 开屏 2s Lottie 行走小狗动效
│   └── 周兴-通用简历251224.pdf     # 简历 PDF 下载文件
├── css/                          # 样式表
│   ├── base.css                  # 全局 Reset 与基础版心（.w）
│   ├── index.css                 # 原版 me2021 首屏、导航、第二大脑、影像集、关于我、联系我与基础响应式
│   └── projects.css              # 五层作品/实习板块、T1 四层 3D 视差、互锁实习卡、金牌勋章、站内弹窗与移动端适配
├── js/                           # 原生脚本
│   ├── projects-data.js          # 全站唯一结构化数据源（window.PORTFOLIO_DATA：17 主项目 + 2 实习 + 12 画廊 + 经历荣誉）
│   ├── projects-render.js        # 渲染引擎、分类/画廊筛选、互锁卡片 SVG 路径计算、视差监听、三模详情弹窗、?audit=1 审计模式
│   ├── effect.js                 # 桌面端鼠标跟随暖金光效与首屏离屏暂停调度
│   ├── zdog.dist.min.js          # Zdog 轻量 3D 引擎
│   └── mobile-zdog.js            # 移动端（<=768px）首屏可拖拽 3D 皇冠头像雕塑
└── image/                        # 页面固定 UI 图标、Logo、首屏背景与相册缩略图
    ├── logo.png / bglight.png / emailbg.png / rabbit0.svg
    ├── album1.png ~ album8.png / myalbum.png
    └── 社交图标（500px / blog / github / twitter / weixin / youxiang / zhanku 的常驻与 hover 双态 SVG）
```

---

## 三、页面五层信息架构

1. **首屏 Hero**：PC 端保留简介、社交外链与 Spline 3D 交互展示；移动端（`<=768px`）切换为可 360° 触控拖拽的 Zdog 3D 皇冠雕塑。
2. **核心主打项目（T1 · 7 项）**：全宽毛玻璃横卡，`1050×720` 统一编辑式头图 + PC 端四层 3D 视差实景拼贴（移动端无遮挡纯净展示）。
3. **实习经历（2 段）**：位于 T1 与 T2 之间的左右交错互锁咬合卡片（iGroup 长煦 + 耶鲁 HealAura），支持站内「实习详录」双实习切换弹窗。
4. **分类作品库（T2 · 10 项）**：双列毛玻璃卡片网格 + 4 分类 Tab 筛选（`全部` / `AI 与全栈` / `XR 与软硬结合` / `工业与 UI/UX`）。
5. **去码头整点薯条 🍟（T3/T4 画廊 · 12 项）**：三列 4×3 满格轻展示画廊（统一 `1050×600` 编辑式封面）+ 分档筛选。
6. **经历与荣誉 + 延伸区**：双列时间线（科研/社团/学术 + 竞赛荣誉）、第二大脑（[blog.karyll.fun](https://blog.karyll.fun/)）、影像集（500px）、关于我与联系我。

---

## 四、本地预览与校验

```powershell
# 启动本地开发预览服务
npm start

# 开启图床素材审计模式（浏览器访问）
# http://localhost:<port>/index.html?audit=1

# 提交前 JS 语法检查
node --check js/projects-data.js
node --check js/projects-render.js
node --check js/effect.js
```
